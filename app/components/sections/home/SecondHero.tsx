import { Link } from "react-router";
import { Photo } from "../../ui/Photo.tsx";
import type { SectionProps } from "./shared.ts";

export function SecondHero({ copy, to }: SectionProps) {
  const { eyebrow, title, text, action } = copy.direction;
  return (
    <section id="second-hero" aria-labelledby="direction-title">
      <div className="showcase">
        <Photo src={copy.images.secondHero} mobile={copy.images.secondHeroMobile} />
        <div className="showcase-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="direction-title" className="title-section">{title}</h2>
          <p>{text}</p>
          <Link className="btn btn-light" to={to("services")}>{action}</Link>
        </div>
      </div>
    </section>
  );
}
