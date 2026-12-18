import { Link } from "react-router";
import { PhotoRotator } from "../../ui/PhotoRotator.tsx";
import { slideLabel, type SectionProps } from "./shared.ts";

export function SecondHero({ copy, to }: SectionProps) {
  const { eyebrow, title, text, action } = copy.direction;
  return (
    <section id="second-hero" aria-labelledby="direction-title">
      <div className="showcase">
        <PhotoRotator
          images={copy.images.secondHero}
          mobile={copy.images.secondHeroMobile}
          sizes="max(100vw, calc((100svh - 4rem) * 16 / 9))"
          mobileSizes="max(100vw, calc((100svh - 4rem) * 9 / 16))"
          indicatorLabel={slideLabel(copy)}
        />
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
