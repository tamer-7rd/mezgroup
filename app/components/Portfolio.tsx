import { getPortfolioContent } from "../content/index.ts";
import { tenders } from "../content/shared.ts";
import { usePage } from "../lib/usePage.ts";
import { CompanyOverview } from "./sections/shared/CompanyOverview.tsx";
import { FeaturedProjects } from "./sections/shared/FeaturedProjects.tsx";

export default function Portfolio() {
  const { locale } = usePage();
  const copy = getPortfolioContent(locale);
  return (
    <>
      <title>{`${copy.title} | MEZ Group`}</title>
      <meta name="description" content={copy.description} />
      <main className="portfolio-page">
        <CompanyOverview title={copy.title} paragraphs={copy.overview} note={copy.note} />
        {/* Same module as Home "Seçilmiş layihələr"; its button leads to the company tenders on etender.gov.az */}
        <FeaturedProjects
          key={locale}
          {...copy.projects}
          illustration={copy.illustration}
          action={{ label: copy.tendersAction, to: tenders.url, external: true }}
        />
      </main>
    </>
  );
}
