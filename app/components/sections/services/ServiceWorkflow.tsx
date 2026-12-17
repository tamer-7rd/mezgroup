import type { ComponentType } from "react";
import type { ServiceStepId } from "../../../content/shared.ts";
import { AgreementIcon, RequestIcon, RequirementsIcon, SelectionIcon, SupplyIcon } from "../../icons.tsx";

type Step = { id: ServiceStepId; title: string; text: string };
type Props = { title: string; steps: readonly Step[] };

const icons: Record<ServiceStepId, ComponentType> = {
  request: RequestIcon,
  needs: RequirementsIcon,
  selection: SelectionIcon,
  agreement: AgreementIcon,
  supply: SupplyIcon,
};

/** Grey panel with the order workflow: steps linked by orange arrows (across on desktop, down on mobile). */
export function ServiceWorkflow({ title, steps }: Props) {
  return (
    <section aria-labelledby="workflow-title" className="site-width section">
      <div className="workflow">
        <h2 id="workflow-title" className="title-section">{title}</h2>
        {/* The ordered list carries the sequence; arrows are decoration */}
        <ol className="workflow-steps">
          {steps.map((step, index) => {
            const Icon = icons[step.id];
            return (
              <li key={step.id} className="workflow-step">
                <span className="workflow-icon"><Icon /></span>
                <div>
                  <span className="workflow-number">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="title-card">{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                {index < steps.length - 1 && <span className="workflow-arrow" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
