import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteConfig } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [l, `${siteConfig.siteUrl}/${l}`]));
  return locales.map((l) => ({
    url: `${siteConfig.siteUrl}/${l}`,
    changeFrequency: "weekly",
    priority: l === "hy" ? 1 : 0.9,
    alternates: { languages },
  }));
}
