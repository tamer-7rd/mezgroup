import type { Locale } from "../config/locales.ts";
import type { PageId } from "../config/pages.ts";
import { homeCopy } from "./home.ts";
import { content } from "./index.ts";
import type { ResponsiveImage } from "../lib/imageSources.ts";

// Only images explicitly approved for social previews belong here.
export const socialImages: Partial<Record<PageId, ResponsiveImage>> = {};

export function pageMetadata(locale: Locale, id: PageId) {
  const copy = content[locale];
  const company = id === "about" || id === "team" || id === "culture" ? copy.company.pages[id] : undefined;
  const heading = company?.title ?? copy.navigation[id];
  const description = id === "home" ? `${heading}. ${homeCopy[locale].direction.text}`
    : id === "products" ? copy.productsPage.description
    : id === "services" ? copy.servicesPage.description
    : id === "contact" ? copy.contactPage.description
    : id === "portfolio" ? copy.portfolioPage.description
    : copy.company.pages[id].description;
  return { title: id === "culture" ? heading : `${heading} | MEZ Group`, description };
}
