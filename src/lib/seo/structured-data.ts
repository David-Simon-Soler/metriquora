import { getAbsoluteUrl, getCanonicalSiteUrl } from "@/config/site-url";

type ToolStructuredData = {
  breadcrumbName: string;
  description: string;
  name: string;
  path: `/${string}`;
};

export function createSiteStructuredData() {
  const siteUrl = getCanonicalSiteUrl();
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": organizationId,
        "@type": "Organization",
        logo: getAbsoluteUrl("/brand/metriquora-mark.svg"),
        name: "Metriquora",
        url: siteUrl,
      },
      {
        "@id": websiteId,
        "@type": "WebSite",
        inLanguage: "es",
        name: "Metriquora",
        publisher: {
          "@id": organizationId,
        },
        url: siteUrl,
      },
    ],
  };
}

export function createToolStructuredData({
  breadcrumbName,
  description,
  name,
  path,
}: ToolStructuredData) {
  const pageUrl = getAbsoluteUrl(path);

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      applicationCategory: "BusinessApplication",
      description,
      isAccessibleForFree: true,
      name,
      offers: {
        "@type": "Offer",
        price: 0,
        priceCurrency: "EUR",
      },
      operatingSystem: "Cualquier navegador web moderno",
      url: pageUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          item: getAbsoluteUrl("/es"),
          name: "Inicio",
          position: 1,
        },
        {
          "@type": "ListItem",
          item: pageUrl,
          name: breadcrumbName,
          position: 2,
        },
      ],
    },
  ];
}
