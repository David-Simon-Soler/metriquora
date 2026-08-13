import type { MetadataRoute } from "next";

import { getAbsoluteUrl } from "@/config/site-url";

const indexablePaths = [
  "/es",
  "/es/roas-calculator",
  "/es/cpa-calculator",
  "/es/cpc-calculator",
  "/es/cpm-calculator",
  "/es/ctr-calculator",
  "/es/conversion-rate-calculator",
  "/es/campaign-profitability-simulator",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map((path) => ({
    url: getAbsoluteUrl(path),
  }));
}
