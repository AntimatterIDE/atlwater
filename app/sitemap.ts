import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");

  const routes = [
    "",
    "/our-source",
    "/our-water",
    "/business-enquiries",
    "/quality",
    "/contact",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${base}${route || "/"}`,
    lastModified: "2026-12-05",
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
