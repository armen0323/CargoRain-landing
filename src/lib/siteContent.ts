import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Locale } from "@/i18n/config";
import { getDictionary, type Dictionary } from "@/i18n/get-dictionary";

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

/** The sections the page shows, in the order it shows them, when the API has not said otherwise. */
export const DEFAULT_SECTIONS = [
  "hero", "problem", "solution", "features", "film", "how", "platforms", "trust", "pricing", "faq", "early",
] as const;

/** Feature cards the page has a hand-built block for; any other card is shown in the grid at the end. */
export const BUILT_IN_FEATURES = [
  "board", "sort", "map", "matching", "docket", "workspace", "block", "teams", "search", "contact", "forum",
] as const;

export interface FeatureCard {
  slug: string;
  title: string;
  body: string;
  badge: string;
  image: string | null;
}

interface LandingPayload {
  language: Locale;
  preview: boolean;
  sections: string[];
  content: Record<string, unknown>;
  publishedAt: string | null;
}

export interface SiteContent {
  /** The dictionary the components read, with whatever admins wrote merged in */
  t: Dictionary;
  /** The visible sections, in the order an admin arranged them */
  sections: string[];
  /** Cards an admin added beyond the ones the page has a block for */
  extraFeatures: FeatureCard[];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Nothing worth showing: the built-in text wins over an empty field, so a page is never blank. */
const isEmpty = (value: unknown) =>
  value === undefined || value === null || (typeof value === "string" && value.trim() === "") || (Array.isArray(value) && value.length === 0);

/** What the API sent, laid over the built-in text. Lists replace; everything else merges key by key. */
function merge(base: unknown, over: unknown): unknown {
  if (isEmpty(over)) return base;
  if (Array.isArray(over)) return over;
  if (isRecord(base) && isRecord(over)) {
    const result: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(over)) result[key] = key in base ? merge(base[key], value) : value;
    return result;
  }
  return over;
}

/**
 * Two shapes the panel keeps as lists, because an admin may add to them, but the page reads by name:
 * a feature card goes back under its own slug, and a plan keeps the id the pricing block looks up.
 */
function reshape(content: Record<string, unknown>): Record<string, unknown> {
  const result = { ...content };

  const features = result.features;
  if (isRecord(features) && Array.isArray(features.cards)) {
    const bySlug: Record<string, unknown> = {};
    for (const card of features.cards) {
      if (isRecord(card) && typeof card.slug === "string") bySlug[card.slug] = card;
    }
    result.features = { ...features, ...bySlug };
  }

  const pricing = result.pricing;
  if (isRecord(pricing) && Array.isArray(pricing.plans)) {
    result.pricing = {
      ...pricing,
      plans: pricing.plans.map((plan) => (isRecord(plan) ? { ...plan, id: plan.slug } : plan)),
    };
  }

  return result;
}

function featureCards(content: Record<string, unknown>): FeatureCard[] {
  const features = content.features;
  if (!isRecord(features) || !Array.isArray(features.cards)) return [];
  const builtIn = new Set<string>(BUILT_IN_FEATURES);

  return features.cards
    .filter(isRecord)
    .filter((card) => typeof card.slug === "string" && !builtIn.has(card.slug))
    .map((card) => ({
      slug: String(card.slug),
      title: typeof card.title === "string" ? card.title : "",
      body: typeof card.body === "string" ? card.body : "",
      badge: typeof card.badge === "string" ? card.badge : "",
      image: typeof card.image === "string" ? card.image : null,
    }))
    .filter((card) => card.title !== "");
}

/**
 * The published content for one language.
 *
 * Cached for five minutes and tagged, so an ordinary visit costs nothing and a publish reaches the site at once
 * through /api/revalidate. A failed request is cached too, which is why the window is short: the site heals
 * itself within five minutes even if nobody publishes again.
 */
async function fetchPayload(lang: Locale): Promise<LandingPayload | null> {
  "use cache";
  cacheTag(LANDING_TAG);
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  const base = process.env.LANDING_API_URL;
  if (!base) return null;

  try {
    const response = await fetch(`${base.replace(/\/+$/, "")}/landing?lang=${lang}`, {
      headers: { accept: "application/json" },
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
  if (!payload || !isRecord(payload.content)) {
    return { t: base, sections: [...DEFAULT_SECTIONS], extraFeatures: [] };
  }

  const content = reshape(payload.content);
  return {
    t: merge(base, content) as Dictionary,
    sections: payload.sections.length > 0 ? payload.sections : [...DEFAULT_SECTIONS],
    extraFeatures: featureCards(payload.content),
  };
}
