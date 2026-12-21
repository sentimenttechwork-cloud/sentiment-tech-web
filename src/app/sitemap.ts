import type { MetadataRoute } from "next";
import { COMPANY_CONFIG } from "@/config/company";
import { SERVICES_DATA } from "@/config/services";
import { INSIGHTS_DATA } from "@/config/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_CONFIG.brand.domain;
  const now = new Date();

  const corePages: {
    route: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { route: "", changeFrequency: "weekly", priority: 1.0 },
    { route: "/services", changeFrequency: "weekly", priority: 0.95 },
    { route: "/industries", changeFrequency: "monthly", priority: 0.9 },
    { route: "/technologies", changeFrequency: "monthly", priority: 0.85 },
    { route: "/about", changeFrequency: "monthly", priority: 0.85 },
    { route: "/work", changeFrequency: "monthly", priority: 0.8 },
    { route: "/insights", changeFrequency: "weekly", priority: 0.85 },
    { route: "/careers", changeFrequency: "weekly", priority: 0.75 },
    { route: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { route: "/site-map", changeFrequency: "monthly", priority: 0.5 },
    { route: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { route: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.3 },
    { route: "/cookie-policy", changeFrequency: "yearly", priority: 0.3 },
  ];

  const servicePages = SERVICES_DATA.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const insightPages = INSIGHTS_DATA.map((a) => ({
    url: `${baseUrl}/insights/${a.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...corePages.map((p) => ({
      url: `${baseUrl}${p.route}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...servicePages,
    ...insightPages,
  ];
}
