export const locales = ["hy", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "hy";

export const localeNames: Record<Locale, { short: string; native: string; og: string }> = {
  hy: { short: "HY", native: "Հայերեն", og: "hy_AM" },
  ru: { short: "RU", native: "Русский", og: "ru_RU" },
  en: { short: "EN", native: "English", og: "en_US" },
};

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
