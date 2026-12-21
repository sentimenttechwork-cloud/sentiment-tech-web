import type { MetadataRoute } from "next";
import { COMPANY_CONFIG } from "@/config/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${COMPANY_CONFIG.brand.domain}/sitemap.xml`,
    host: COMPANY_CONFIG.brand.domain,
  };
}
