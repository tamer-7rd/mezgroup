import { layout, route, type RouteConfig } from "@react-router/dev/routes";
import { companyPages, pages, type CompanyPageId, type Page, type PageId } from "./config/pages.ts";

const companyModules: Record<CompanyPageId, string> = {
  about: "components/AboutCompany.tsx",
  team: "components/OurTeam.tsx",
  culture: "components/Culture.tsx",
};

// Pages with their own module; the rest share the generic page (Home and drafts).
const pageModules: Partial<Record<PageId, string>> = {
  services: "components/Services.tsx",
  contact: "components/Contact.tsx",
  portfolio: "components/Portfolio.tsx",
  products: "components/Products.tsx",
};

function pageRoute({ id, segment }: Page, file: string) {
  return route(segment ? `:lang/${segment}` : ":lang", file, { id, caseSensitive: true });
}

export default [
  route("/", "routes/start.tsx"),
  layout("routes/site.tsx", [
    ...pages.filter((page) => page.companyOrder === null).map((page) => pageRoute(page, pageModules[page.id] ?? "routes/page.tsx")),
    layout("components/layout/AboutLayout.tsx", companyPages.map((page) => pageRoute(page, companyModules[page.id]))),
  ]),
  route("*", "routes/not-found.tsx", { id: "not-found" }),
] satisfies RouteConfig;
