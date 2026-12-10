import type { MetadataRoute } from "next";
import { ALL_ASSETS, CATEGORIES } from "@/lib/catalog";
import { LANDINGS } from "@/lib/landings";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-10");
  const core = ["", "/loaders/", "/components/", "/studio/", "/developers/", "/license/", "/privacy/", "/terms/", "/contact/"].map(
    (p) => ({
      url: `${SITE.url}${p || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.8,
    })
  );

  const cats = CATEGORIES.map((c) => ({
    url: `${SITE.url}/category/${c.slug}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const landings = LANDINGS.map((l) => ({
    url: `${SITE.url}/${l.slug}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const assets = ALL_ASSETS.map((a) => ({
    url: `${SITE.url}/asset/${a.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...core, ...cats, ...landings, ...assets];
}
