import { content, getStatisticsContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { CompanyOverview } from "./sections/shared/CompanyOverview.tsx";
import { Statistics } from "./sections/shared/Statistics.tsx";

export default function AboutCompany() {
  const { locale } = usePage();
  const { company } = content[locale];
  const { title, description } = company.pages.about;
  return (
    <>
      <title>{`${title} | MEZ Group`}</title>
      <meta name="description" content={description} />
      <CompanyOverview title={title} paragraphs={company.overview} note={company.overviewNote} />
      <Statistics {...getStatisticsContent(locale)} />
    </>
  );
}
