import type { MetadataRoute } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { SERVICES_DATA } from "@/config/services";
import { INSIGHTS_DATA } from "@/config/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_CONFIG.brand.domain;
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/technologies",
    "/work",
    "/careers",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
    "/site-map",
  ];

  const serviceRoutes = SERVICES_DATA.map((s) => `/services/${s.slug}`);
  const insightRoutes = INSIGHTS_DATA.map((a) => `/insights/${a.slug}`);

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
