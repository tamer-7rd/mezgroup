import type { ComponentType, CSSProperties, ReactNode } from "react";

export type WorkflowStep = { id: string; title: string; text?: string; icon: ComponentType };

type Props = {
  titleId: string;
  title: string;
  text?: string;
  steps: readonly WorkflowStep[];
  /** Extra content under the steps, inside the same panel (About: the warehouse note). */
  children?: ReactNode;
};

/**
 * Grey panel with numbered steps linked by orange arrows: across on desktop, down on narrower
 * screens (Services order workflow, About stages of supply). Six or more steps need a wider
 * screen for one row, see .workflow-long.
 */
export function Workflow({ titleId, title, text, steps, children }: Props) {
  return (
    <section aria-labelledby={titleId} className="site-width section">
      <div className={steps.length > 5 ? "workflow workflow-long" : "workflow"}>
        <header className="workflow-head">
          <h2 id={titleId} className="title-section">{title}</h2>
          {text && <p>{text}</p>}
        </header>
        {/* The ordered list carries the sequence; arrows are decoration */}
        <ol className="workflow-steps" style={{ "--steps": steps.length } as CSSProperties}>
          {steps.map(({ id, title: stepTitle, text: stepText, icon: Icon }, index) => (
            <li key={id} className="workflow-step">
              <span className="workflow-icon"><Icon /></span>
              <div>
                <span className="workflow-number">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="title-card">{stepTitle}</h3>
                {stepText && <p>{stepText}</p>}
              </div>
              {index < steps.length - 1 && <span className="workflow-arrow" aria-hidden="true" />}
            </li>
          ))}
        </ol>
        {children}
      </div>
    </section>
  );
}
