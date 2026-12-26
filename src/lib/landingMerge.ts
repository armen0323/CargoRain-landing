import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

/**
 * Laying what admins wrote over the text the site ships with.
 *
 * Kept apart from siteContent.ts, which may only run on the server, because the preview pane in the admin
 * panel does exactly the same merge in the browser: an editor types, and the page beside them is rebuilt from
 * the words they have not saved yet. One copy of these rules, used by both, is what keeps the preview honest.
 */

/** The sections the page shows, in the order it shows them, when the API has not said otherwise. */
export const DEFAULT_SECTIONS = [
  // "How it works" comes early on purpose. It is the third question a cold visitor asks - what is this, is
  // it for me, how does it work - and behind the feature cards it used to answer seventh, to someone who
  // had already decided whether to keep reading. The cards themselves are the solutions now, and they are
  // read at /solutions rather than here.
  "hero", "logos", "problem", "solution", "how", "film", "numbers", "voices", "platforms",
  "trust", "calculator", "pricing", "faq", "early",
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

export interface LandingPayload {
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


/** The site's text for one language: what it ships with, with whatever the API sent laid over it. */
export function composeContent(base: Dictionary, payload: LandingPayload | null): SiteContent {
  if (!payload || !isRecord(payload.content)) {
    return { t: base, sections: [...DEFAULT_SECTIONS], extraFeatures: [] };
  }

  return {
    t: merge(base, reshape(payload.content)) as Dictionary,
    sections: payload.sections.length > 0 ? payload.sections : [...DEFAULT_SECTIONS],
    extraFeatures: featureCards(payload.content),
  };
}
