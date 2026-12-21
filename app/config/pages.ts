import type { Locale } from "./locales.ts";

export const registry = [
  { id: "home", segment: "", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: null },
  { id: "about", segment: "about", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: 1 },
  { id: "team", segment: "team", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: 2 },
  { id: "products", segment: "products", published: false, showInMenu: true, footerColumn: "footerSolutions", companyOrder: null },
  { id: "services", segment: "services", published: false, showInMenu: true, footerColumn: "footerSolutions", companyOrder: null },
  { id: "portfolio", segment: "portfolio", published: false, showInMenu: true, footerColumn: "footerSolutions", companyOrder: null },
  { id: "culture", segment: "culture", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: 3 },
  { id: "contact", segment: "contact", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: null },
] as const;

export type Page = (typeof registry)[number];

// Vite replaces this single key for both the browser and prerender bundles.
export const pages: readonly Page[] = registry.filter((page) =>
  process.env.MEZ_BUILD !== "release" || page.published,
);
export type PageId = Page["id"];

export function pagePath(locale: Locale, page: Page) {
  return page.segment ? `/${locale}/${page.segment}` : `/${locale}`;
}

export const companyPages = pages
  .filter((page) => page.companyOrder !== null)
  .sort((a, b) => a.companyOrder - b.companyOrder);

export type CompanyPageId = (typeof companyPages)[number]["id"];

/** Menu/Footer entry that stands for a page: pages kept out of the menu belong to About. */
export function menuPageId(id: PageId): PageId {
  const page = pages.find((entry) => entry.id === id);
  return page && !page.showInMenu && page.companyOrder !== null ? (companyPages[0]?.id ?? id) : id;
}

/** aria-current for a menu/Footer link: "page" on the page itself, "true" on its parent section. */
export function menuCurrent(current: PageId, id: PageId) {
  if (current === id) return "page" as const;
  return menuPageId(current) === id ? ("true" as const) : undefined;
}
