import type { Locale } from "../config/locales.ts";
import { pages, pagePath, type PageId } from "../config/pages.ts";
import type { HomeContent } from "../content/index.ts";
import { VideoHero } from "./sections/home/VideoHero.tsx";
import { SecondHero } from "./sections/home/SecondHero.tsx";
import { Statistics } from "./sections/shared/Statistics.tsx";
import { CompanyValues } from "./sections/home/CompanyValues.tsx";
import { CustomerSegments } from "./sections/home/CustomerSegments.tsx";
import { FeaturedProjects } from "./sections/shared/FeaturedProjects.tsx";
import { ProductCategories } from "./sections/home/ProductCategories.tsx";
import { BrandCulture } from "./sections/home/BrandCulture.tsx";
import { Team } from "./sections/home/Team.tsx";
import { ContactCTA } from "./sections/shared/ContactCTA.tsx";

export function Home({ locale, copy }: { locale: Locale; copy: HomeContent }) {
  function to(id: PageId) {
    const page = pages.find((entry) => entry.id === id);
    return page ? pagePath(locale, page) : `/${locale}`;
  }
  const props = { copy, to };
  const { action, ...projects } = copy.projects;
  return (
    <main className="home">
      <VideoHero {...props} />
      <SecondHero {...props} />
      <Statistics {...copy.statistics} />
      <CompanyValues {...props} />
      <CustomerSegments {...props} />
      <FeaturedProjects
        key={locale}
        {...projects}
        illustration={copy.illustration}
        action={{ label: action, to: to("portfolio") }}
      />
      <ProductCategories {...props} />
      <BrandCulture {...props} />
      <Team {...props} />
      <ContactCTA {...copy.contact} message={copy.whatsappMessage} path={`/${locale}`} />
    </main>
  );
}
