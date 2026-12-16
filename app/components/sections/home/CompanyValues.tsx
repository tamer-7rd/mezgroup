import { PhotoRotator } from "../../ui/PhotoRotator.tsx";
import { slideLabel, type SectionProps } from "./shared.ts";

export function CompanyValues({ copy }: SectionProps) {
  const { materials, meeting, chair } = copy.images;
  return (
    <section id="company-values" aria-labelledby="values-title" className="split split-screen">
      <PhotoRotator images={[materials, meeting, chair]} label={copy.illustration} indicatorLabel={slideLabel(copy)} />
      <div className="panel">
        <h2 id="values-title" className="title-section">{copy.values.title}</h2>
        <ul className="values">
          {copy.values.items.map(([title, text]) => (
            <li key={title}>
              <h3 className="title-card">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
