import type { Metadata } from "next";

import { socialImages } from "@/config/social-image";

type PageMetadata = {
  description: string;
  path: `/${string}`;
  socialDescription?: string;
  socialTitle?: string;
  title: string;
};

export function createPageMetadata({
  description,
  path,
  socialDescription = description,
  title,
  socialTitle = title,
}: PageMetadata): Metadata {
  return {
    alternates: {
      canonical: path,
    },
    description,
    openGraph: {
      description: socialDescription,
      images: socialImages,
      locale: "es_ES",
      siteName: "Metriquora",
      title: socialTitle,
      type: "website",
      url: path,
    },
    title,
    twitter: {
      card: "summary_large_image",
      description: socialDescription,
      images: socialImages,
      title: socialTitle,
    },
  };
}
