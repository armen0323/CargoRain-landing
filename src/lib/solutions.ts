import type { Dictionary } from "@/i18n/dictionaries/en";

/**
 * The solutions: one per feature the product has, each with a page of its own.
 *
 * The slugs are the code names the admin panel already stores its feature cards under, so a card and its page
 * are the same thing - rename nothing, and adding copy in the panel fills the page in. The order here is the
 * order the header's menu and the index page use.
 */
export const SOLUTION_SLUGS = [
  "board", "sort", "map", "matching",
  "docket", "workspace", "block", "teams",
  "search", "contact", "forum",
] as const;

export type SolutionSlug = (typeof SOLUTION_SLUGS)[number];

/** The three families the home page already groups the features into; the menu follows them. */
export const SOLUTION_GROUPS: { key: "board" | "docket" | "community"; slugs: SolutionSlug[] }[] = [
  { key: "board", slugs: ["board", "sort", "map", "matching"] },
  { key: "docket", slugs: ["docket", "workspace", "block", "teams"] },
  { key: "community", slugs: ["search", "contact", "forum"] },
];

export const isSolutionSlug = (value: string): value is SolutionSlug =>
  (SOLUTION_SLUGS as readonly string[]).includes(value);

/** What a solution's page is built from. Everything past the title and the body is optional. */
export interface Solution {
  slug: SolutionSlug;
  title: string;
  body: string;
  badge: string;
  image: string | null;
  /** The code name of the icon an admin picked, e.g. "map-pin"; empty when they picked none */
  icon: string;
  pageTitle: string;
  pageDescription: string;
  problem: string;
  how: string;
  points: string[];
  outcome: string;
  quote: string;
  quoteBy: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const str = (source: Record<string, unknown>, key: string): string =>
  (typeof source[key] === "string" ? source[key] : "");

/**
 * One solution, read out of the dictionary the API merged into.
 *
 * The story fields are not declared in `src/i18n/dictionaries` on purpose: they ship empty, and declaring
 * eleven slugs times six fields times three languages of empty strings would be a hundred and ninety-eight
 * lines that say nothing. They are read loosely here instead, and a field nobody has written is "".
 */
export function solutionOf(t: Dictionary, slug: SolutionSlug): Solution {
  const features = t.features as unknown as Record<string, unknown>;
  const card = isRecord(features[slug]) ? features[slug] : {};
  const points = Array.isArray(card.points) ? card.points.filter((p): p is string => typeof p === "string") : [];

  return {
    slug,
    title: str(card, "title"),
    body: str(card, "body"),
    badge: str(card, "badge"),
    image: typeof card.image === "string" ? card.image : null,
    icon: str(card, "icon"),
    pageTitle: str(card, "pageTitle"),
    pageDescription: str(card, "pageDescription"),
    problem: str(card, "problem"),
    how: str(card, "how"),
    points,
    outcome: str(card, "outcome"),
    quote: str(card, "quote"),
    quoteBy: str(card, "quoteBy"),
  };
}

/** Every solution that has a name, in menu order. One whose title an admin cleared is left out. */
export const solutionsOf = (t: Dictionary): Solution[] =>
  SOLUTION_SLUGS.map((slug) => solutionOf(t, slug)).filter((solution) => solution.title !== "");
