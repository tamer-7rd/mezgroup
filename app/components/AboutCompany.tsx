import type { ComponentType } from "react";
import { Link } from "react-router";
import { pages, pagePath, type PageId } from "../config/pages.ts";
import { getAboutContent } from "../content/index.ts";
import type { AboutDirectionId, SupplyStepId } from "../content/shared.ts";
import { usePage } from "../lib/usePage.ts";
import {
  AssemblyIcon, DeliveryIcon, DurableGoodsIcon, InstallationIcon, InstitutionIcon,
  OfficeEquipmentIcon, OfficeFurnitureIcon, PurchasingIcon, TransportIcon, WarehouseIcon,
} from "./icons.tsx";
import { CompanyOverview } from "./sections/shared/CompanyOverview.tsx";
import { Statistics } from "./sections/shared/Statistics.tsx";
import { Workflow } from "./sections/shared/Workflow.tsx";
import { Photo } from "./ui/Photo.tsx";
import { SectionIntro } from "./ui/SectionIntro.tsx";

const directionIcons: Record<AboutDirectionId, ComponentType> = {
  officeFurniture: OfficeFurnitureIcon,
  durableGoods: DurableGoodsIcon,
  institutions: InstitutionIcon,
  equipment: OfficeEquipmentIcon,
};

const stepIcons: Record<SupplyStepId, ComponentType> = {
  purchasing: PurchasingIcon,
  transport: TransportIcon,
  warehousing: WarehouseIcon,
  assembly: AssemblyIcon,
  delivery: DeliveryIcon,
  installation: InstallationIcon,
};

/** Lead and cover photo, Statistics shared with Home, supply lines, stages of supply, customers. */
export default function AboutCompany() {
  const { locale } = usePage();
  const copy = getAboutContent(locale);
  function to(id: PageId) {
    const page = pages.find((entry) => entry.id === id);
    return page ? pagePath(locale, page) : `/${locale}`;
  }
  return (
    <div className="about-company">
      <title>{`${copy.title} | MEZ Group`}</title>
      <meta name="description" content={copy.description} />
      <CompanyOverview title={copy.title} paragraphs={[copy.lead]} />
      <Photo src={copy.cover} className="about-cover site-width" sizes="min(100vw, 90rem)" priority />
      <Statistics {...copy.statistics} />

      <section id="about-directions" aria-labelledby="directions-title" className="site-width section">
        <SectionIntro id="directions-title" title={copy.directionsTitle} />
        <ul className="about-directions">
          {copy.directions.map(({ id, title, text }) => {
            const Icon = directionIcons[id];
            return (
              <li key={id}>
                <span className="about-icon"><Icon /></span>
                <h3 className="title-card">{title}</h3>
                <p>{text}</p>
              </li>
            );
          })}
        </ul>
        <p className="about-action">
          <Link className="btn" to={to("products")}>{copy.directionsAction}</Link>
        </p>
      </section>

      <Workflow
        titleId="supply-title"
        title={copy.supplyTitle}
        text={copy.supplyText}
        steps={copy.steps.map((step) => ({ ...step, icon: stepIcons[step.id] }))}
      >
        <aside className="workflow-note" aria-labelledby="warehouse-title">
          <span className="about-icon"><WarehouseIcon /></span>
          <div>
            <h3 id="warehouse-title" className="title-card">{copy.warehouse.title}</h3>
            <p>{copy.warehouse.text}</p>
          </div>
        </aside>
      </Workflow>

      <section id="about-clients" aria-labelledby="clients-title" className="site-width section">
        <SectionIntro id="clients-title" title={copy.clientsTitle} text={copy.clientsText} />
        <ul className="about-clients">
          {copy.clients.map(({ id, name }) => <li key={id}>{name}</li>)}
        </ul>
        <p className="about-action">
          <Link className="btn" to={to("portfolio")}>{copy.clientsAction}</Link>
        </p>
      </section>
    </div>
  );
}
