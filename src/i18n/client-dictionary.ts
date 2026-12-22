import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

/**
 * The same dictionaries as get-dictionary.ts, but loadable in the browser.
 *
 * Only the admin panel's preview pane ever asks for one, and it asks at the moment an editor starts typing, so
 * the words a visitor already has in their page are never downloaded a second time.
 */
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  ru: () => import("./dictionaries/ru").then((m) => m.ru),
  hy: () => import("./dictionaries/hy").then((m) => m.hy),
};

export const loadDictionary = (locale: Locale) => dictionaries[locale]();
