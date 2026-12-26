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

/**
 * Whether this is one of the eleven the site ships with. A card added in the panel is a solution too and
 * has a page of its own: what makes that page real is a title written on the card, not a name in this
 * file, so a page asks the content rather than this list.
 */
export const isBuiltInSolution = (value: string): value is SolutionSlug =>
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
export function solutionOf(t: Dictionary, slug: string): Solution {
  const features = t.features as unknown as Record<string, unknown>;
  const card = isRecord(features[slug]) ? features[slug] : {};
  const points = Array.isArray(card.points) ? card.points.filter((p): p is string => typeof p === "string") : [];

  return {
    slug: slug as SolutionSlug,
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
/**
 * Every solution the site can show: the eleven it ships with, then whatever the panel has added.
 *
 * The added ones are found in the content rather than passed in. Each card the API sends carries its code
 * name, and the merge files every card under that name, so a key here with a `slug` on it is a card -
 * nothing the dictionary ships with has one. The eleven come from the list above all the same, so the menu
 * is still there on a page rendered while the API is unreachable.
 */
export const solutionsOf = (t: Dictionary): Solution[] => {
  const features = t.features as unknown as Record<string, unknown>;
  const built = new Set<string>(SOLUTION_SLUGS);
  const added = Object.keys(features).filter((key) => {
    const card = features[key];
    return !built.has(key) && isRecord(card) && typeof card.slug === "string";
  });

  return [...SOLUTION_SLUGS, ...added]
    .map((slug) => solutionOf(t, slug))
    .filter((solution) => solution.title !== "");
};

/**
 * The solutions arranged the way the menu and the index show them: the three families the product is sold
 * in, each under its own heading, and anything added in the panel after them.
 *
 * A card added in the panel belongs to no family yet - there is no field for one - so it goes in a last
 * group under the menu's own name rather than into a family nobody chose for it.
 */
export function solutionMenuOf(t: Dictionary): { key: string; label: string; items: Solution[] }[] {
  const all = solutionsOf(t);
  const bySlug = new Map(all.map((one) => [one.slug as string, one]));
  const inAFamily = new Set<string>(SOLUTION_GROUPS.flatMap((group) => group.slugs as readonly string[]));

  const families = SOLUTION_GROUPS.map((group) => ({
    key: group.key,
    label: t.features.groups[group.key],
    items: group.slugs.map((slug) => bySlug.get(slug)).filter((one): one is Solution => Boolean(one)),
  })).filter((group) => group.items.length > 0);

  const added = all.filter((one) => !inAFamily.has(one.slug));
  return added.length > 0
    ? [...families, { key: "added", label: t.solutions.navLabel, items: added }]
    : families;
}
