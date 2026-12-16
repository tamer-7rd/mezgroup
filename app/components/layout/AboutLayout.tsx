import { Outlet } from "react-router";
import { companyPages, pagePath } from "../../config/pages.ts";
import { content } from "../../content/index.ts";
import { usePage } from "../../lib/usePage.ts";
import { CompanyNavigation } from "./CompanyNavigation.tsx";

export default function AboutLayout() {
  const context = usePage();
  const { locale, page } = context;
  const copy = content[locale].company;
  const links = companyPages.map((entry) => ({
    id: entry.id,
    href: pagePath(locale, entry),
    text: copy.pages[entry.id].title,
    current: page.id === entry.id,
  }));
  return (
    <>
      <CompanyNavigation label={copy.label} links={links} />
      <main className="company">
        <Outlet context={context} />
      </main>
    </>
  );
}
