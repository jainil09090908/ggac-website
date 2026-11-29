import type { MetadataRoute } from "next";
import { destinations, universities, courses, scholarships, stories } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.ggac-edu.com";
  const pages = ["", "/about", "/destinations", "/universities", "/courses", "/scholarships", "/services", "/success-stories"];
  const entries: MetadataRoute.Sitemap = pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: "2026-11-29",
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.8,
  }));
  // Detail pages (Phase 1 data is static; detail anchors live on list pages)
  void destinations; void universities; void courses; void scholarships; void stories;
  return entries;
}
