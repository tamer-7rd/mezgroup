import type { Locale } from "./locales.ts";

export const pages = [
  { id: "home", segment: "", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: null },
  { id: "about", segment: "about", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: 1 },
  { id: "team", segment: "team", published: false, showInMenu: false, footerColumn: null, companyOrder: 2 },
  { id: "products", segment: "products", published: false, showInMenu: true, footerColumn: "footerSolutions", companyOrder: null },
  { id: "services", segment: "services", published: false, showInMenu: true, footerColumn: "footerSolutions", companyOrder: null },
  { id: "portfolio", segment: "portfolio", published: false, showInMenu: true, footerColumn: "footerSolutions", companyOrder: null },
  { id: "culture", segment: "culture", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: 3 },
  { id: "contact", segment: "contact", published: false, showInMenu: true, footerColumn: "footerCompany", companyOrder: null },
] as const;

export type Page = (typeof pages)[number];
export type PageId = Page["id"];

export function pagePath(locale: Locale, page: Page) {
  return page.segment ? `/${locale}/${page.segment}` : `/${locale}`;
}

export const companyPages = pages
  .filter((page) => page.companyOrder !== null)
  .sort((a, b) => a.companyOrder - b.companyOrder);

export type CompanyPageId = (typeof companyPages)[number]["id"];
