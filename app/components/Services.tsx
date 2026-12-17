import { pagePath } from "../config/pages.ts";
import { getServicesContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { ServiceDirections } from "./sections/services/ServiceDirections.tsx";
import { ServiceWorkflow } from "./sections/services/ServiceWorkflow.tsx";
import { ContactCTA } from "./sections/shared/ContactCTA.tsx";

export default function Services() {
  const { locale, page } = usePage();
  const copy = getServicesContent(locale);
  const path = pagePath(locale, page);
  return (
    <>
      <title>{`${copy.title} | MEZ Group`}</title>
      <meta name="description" content={copy.description} />
      <main className="services-page">
        <header className="services-intro site-width">
          <h1 className="title-section">{copy.title}</h1>
          <p>{copy.lead}</p>
          <p className="draft">{copy.note}</p>
        </header>
        <ServiceWorkflow title={copy.workflowTitle} steps={copy.steps} />
        <ServiceDirections directions={copy.directions} photoPlaceholder={copy.photoPlaceholder} />
        <ContactCTA {...copy.cta} message={copy.whatsappMessage} path={path} />
      </main>
    </>
  );
}
