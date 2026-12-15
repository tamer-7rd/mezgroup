import type { Locale } from "./locales.ts";

export const pages = [
  { id: "home", segment: "", published: false },
  { id: "about", segment: "about", published: false },
  { id: "products", segment: "products", published: false },
  { id: "services", segment: "services", published: false },
  { id: "portfolio", segment: "portfolio", published: false },
  { id: "culture", segment: "culture", published: false },
  { id: "contact", segment: "contact", published: false },
] as const;

export type Page = (typeof pages)[number];
export type PageId = Page["id"];

export function pagePath(locale: Locale, page: Page) {
  return page.segment ? `/${locale}/${page.segment}` : `/${locale}`;
}
