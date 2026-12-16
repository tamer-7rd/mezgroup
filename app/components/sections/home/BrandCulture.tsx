import { Link } from "react-router";
import { Photo } from "../../ui/Photo.tsx";
import type { SectionProps } from "./shared.ts";

export function BrandCulture({ copy, to }: SectionProps) {
  const { title, text, action } = copy.culture;
  return (
    <section id="brand-culture" aria-labelledby="culture-title" className="section split">
      <Photo src={copy.images.materials} label={copy.illustration} className="photo-mono" />
      <div className="panel panel-plain">
        <h2 id="culture-title" className="title-section">{title}</h2>
        <p>{text}</p>
        <Link className="btn" to={to("culture")}>{action}</Link>
      </div>
    </section>
  );
}
