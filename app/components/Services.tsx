import { pagePath, pages } from "../config/pages.ts";
import { getServicesContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import type { ComponentType } from "react";
import type { ServiceStepId } from "../content/shared.ts";
import { AgreementIcon, RequestIcon, RequirementsIcon, SelectionIcon, SupplyIcon } from "./icons.tsx";
import { slideLabel } from "./sections/home/shared.ts";
import { ContactCTA } from "./sections/shared/ContactCTA.tsx";
import { StorySplits } from "./sections/shared/StorySplits.tsx";
import { Workflow } from "./sections/shared/Workflow.tsx";

const stepIcons: Record<ServiceStepId, ComponentType> = {
  request: RequestIcon,
  needs: RequirementsIcon,
  selection: SelectionIcon,
  agreement: AgreementIcon,
  supply: SupplyIcon,
};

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
        </header>
        <Workflow
          titleId="workflow-title"
          title={copy.workflowTitle}
          steps={copy.steps.map((step) => ({ ...step, icon: stepIcons[step.id] }))}
        />
        {/* Same module as Home "Hər məkan üçün doğru həll" */}
        <StorySplits
          id="service-directions"
          titleId="directions-title"
          title={copy.directionsTitle}
          text={copy.directionsText}
          stories={stories}
          indicatorLabel={slideLabel(copy)}
          sizes="(max-width: 63.99rem) 100vw, 50vw"
          anchorPrefix="service-"
        />
        <ContactCTA {...copy.cta} message={copy.whatsappMessage} path={path} />
      </main>
    </>
  );
}
