export const locales = ["az", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "az";

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}
