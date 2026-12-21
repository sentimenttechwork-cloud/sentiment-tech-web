import type { Metadata } from "next";
import { COMPANY_CONFIG } from "@/config/company";

export const SITE_URL = COMPANY_CONFIG.brand.domain;

interface BuildSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
  noIndex = false,
}: BuildSeoOptions): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  const defaultKeywords = [
    "Sentiment Tech",
    "custom software development",
    "web application development",
    "mobile app development",
    "AI and machine learning solutions",
    "cloud computing and DevOps",
    "business process automation",
    "IT consulting services",
    "enterprise software engineering",
  ];

  return {
    title,
    description,
    keywords: Array.from(new Set([...keywords, ...defaultKeywords])),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      url: canonicalUrl,
      siteName: COMPANY_CONFIG.brand.displayName,
      title: `${title} | ${COMPANY_CONFIG.brand.displayName}`,
      description,
      locale: "en_US",
      images: [
        {
          url: `${SITE_URL}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${COMPANY_CONFIG.brand.displayName} — ${COMPANY_CONFIG.brand.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${COMPANY_CONFIG.brand.displayName}`,
      description,
      images: [`${SITE_URL}/opengraph-image`],
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
