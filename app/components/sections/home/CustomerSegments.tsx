import { Link } from "react-router";
import { PhotoRotator } from "../../ui/PhotoRotator.tsx";
import { SectionIntro } from "../../ui/SectionIntro.tsx";
import { slideLabel, type SectionProps } from "./shared.ts";

export function CustomerSegments({ copy, to }: SectionProps) {
  const { title, text, action, items } = copy.segments;
  return (
    <section id="customer-segments" aria-labelledby="segments-title" className="section">
      <SectionIntro id="segments-title" title={title} text={text} />
      <div>
        {items.map((item) => (
          <article key={item.id} className="split split-story">
            <PhotoRotator images={item.images} label={copy.illustration} indicatorLabel={slideLabel(copy)} />
            <div className="panel">
              <p className="eyebrow">{item.eyebrow}</p>
              <h3 className="title-section">{item.title}</h3>
              <p>{item.text}</p>
              <Link className="btn" to={to("services")}>{action}</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
