import { pagePath, pages } from "../config/pages.ts";
import { getServicesContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { slideLabel } from "./sections/home/shared.ts";
import { ServiceWorkflow } from "./sections/services/ServiceWorkflow.tsx";
import { ContactCTA } from "./sections/shared/ContactCTA.tsx";
import { StorySplits } from "./sections/shared/StorySplits.tsx";

export default function Services() {
  const { locale, page } = usePage();
  const copy = getServicesContent(locale);
  const path = pagePath(locale, page);
  const stories = copy.directions.map(({ link, action, ...direction }) => {
    const target = pages.find((entry) => entry.id === link);
    return { ...direction, action: { label: action, to: target ? pagePath(locale, target) : `/${locale}` } };
  });
  return (
    <>
      <title>{`${copy.title} | MEZ Group`}</title>
      <meta name="description" content={copy.description} />
      <main className="services-page">
        <header className="services-intro site-width">
          <h1 className="title-section">{copy.title}</h1>
          <p>{copy.lead}</p>
          <nav aria-label={copy.navLabel}>
            <ul className="page-index">
              {copy.directions.map(({ id, title }) => (
                <li key={id}><a className="tag" href={`#service-${id}`}>{title}</a></li>
              ))}
            </ul>
          </nav>
          <p className="draft">{copy.note}</p>
        </header>
        <ServiceWorkflow title={copy.workflowTitle} steps={copy.steps} />
        {/* Same module as Home "Hər məkan üçün doğru həll" */}
        <StorySplits
          id="service-directions"
          titleId="directions-title"
          title={copy.directionsTitle}
          text={copy.directionsText}
          stories={stories}
          illustration={copy.illustration}
          indicatorLabel={slideLabel(copy)}
          anchorPrefix="service-"
        />
        <ContactCTA {...copy.cta} message={copy.whatsappMessage} path={path} />
      </main>
    </>
  );
}
