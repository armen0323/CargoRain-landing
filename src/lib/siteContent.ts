import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { draftMode } from "next/headers";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { composeContent, type LandingPayload, type SiteContent } from "./landingMerge";

export type { FeatureCard, SiteContent } from "./landingMerge";
export { DEFAULT_SECTIONS } from "./landingMerge";

/**
 * The site's text, written by admins in the panel and read from the API.
 *
 * The page never depends on the API being up. Every word also lives in `src/i18n/dictionaries`, and what the
 * API sends is merged over it: a field nobody has written, a section nobody has published, a request that fails
 * - each of those simply leaves the built-in text standing. That is what makes this safe to deploy before the
 * backend is live, and what keeps the site readable if the API is restarting.
 */

/** Invalidated from /api/revalidate the moment an admin publishes. */
export const LANDING_TAG = "landing";

/**
 * The content for one language: what has been published, or the drafts when the reader is an editor.
 *
 * Cached for five minutes and tagged, so an ordinary visit costs nothing and a publish reaches the site at once
 * through /api/revalidate. A failed request is cached too, which is why the window is short: the site heals
 * itself within five minutes even if nobody publishes again.
 *
 * Draft Mode is read here rather than by the caller on purpose: inside `use cache` it costs the page nothing,
 * while reading it outside would make every visit render from scratch. For a reader in Draft Mode Next skips
 * this cache entirely and nothing is stored, so an unpublished headline can never leak into a visitor's page.
 */
async function fetchPayload(lang: Locale): Promise<LandingPayload | null> {
  "use cache";
  cacheTag(LANDING_TAG);
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  const base = process.env.LANDING_API_URL;
  if (!base) return null;

  const secret = process.env.LANDING_PREVIEW_SECRET;
  const draft = secret ? (await draftMode()).isEnabled : false;

  try {
    const response = await fetch(`${base.replace(/\/+$/, "")}/landing?lang=${lang}${draft ? "&preview=1" : ""}`, {
      headers: draft ? { accept: "application/json", "x-preview-secret": secret as string } : { accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    return (await response.json()) as LandingPayload;
  } catch {
    // The site has its own copy of every word; a page that still renders beats an error page
    return null;
  }
}

export async function getSiteContent(lang: Locale): Promise<SiteContent> {
  const [base, payload] = await Promise.all([getDictionary(lang), fetchPayload(lang)]);
  return composeContent(base, payload);
}
