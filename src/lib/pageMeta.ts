import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n/config";
import { siteConfig } from "@/lib/config";

/**
 * A page's own search text.
 *
 * Without this every page inherits the layout's, so five pages go to Google with the home page's title and
 * compete with each other for it - and none of them wins the search they were written for. The canonical and
 * the language alternates have to be per page for the same reason: pointing /en/contact at /en would tell
 * Google the contact page is a copy of the home page.
 */
export function pageMetadata({ lang, path, title, description, noindex }: {
  lang: Locale;
  /** The part after the language, starting with a slash: "/contact" */
  path: string;
  title: string;
  description?: string;
  /** For a page that exists but should never be a search result, like the one the form lands on */
  noindex?: boolean;
}): Metadata {
  const url = `/${lang}${path}`;
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}${path}`]));

  return {
    title,
    ...(description ? { description } : {}),
    alternates: { canonical: url, languages: { ...languages, "x-default": `/hy${path}` } },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title,
      ...(description ? { description } : {}),
      url,
    },
    twitter: { card: "summary_large_image", title, ...(description ? { description } : {}) },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
