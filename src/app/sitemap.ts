import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { siteConfig } from "@/lib/config";
import { SOLUTION_SLUGS } from "@/lib/solutions";

/** Every page, in every language, each listing the other languages as its alternates. */
const PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/solutions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/calculator", priority: 0.7, changeFrequency: "monthly" },
  ...SOLUTION_SLUGS.map((slug) => ({ path: `/solutions/${slug}`, priority: 0.7, changeFrequency: "monthly" as const })),
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // /thank-you is left out on purpose: it is only reachable by filling the form, and nobody should land on it
  // from a search result.
  return PAGES.flatMap(({ path, priority, changeFrequency }) => {
    const languages = Object.fromEntries(locales.map((l) => [l, `${siteConfig.siteUrl}/${l}${path}`]));
    return locales.map((l) => ({
      url: `${siteConfig.siteUrl}/${l}${path}`,
      changeFrequency,
      priority: l === "hy" ? priority : priority - 0.1,
      alternates: { languages },
    }));
  });
}
