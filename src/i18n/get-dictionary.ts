import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.en),
  ru: () => import("./dictionaries/ru").then((m) => m.ru),
  hy: () => import("./dictionaries/hy").then((m) => m.hy),
};

export const getDictionary = (locale: Locale) => dictionaries[locale]();
export type { Dictionary };
