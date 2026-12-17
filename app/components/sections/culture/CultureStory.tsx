import type { StoryCopy } from "../../../content/shared.ts";
import { imageSources } from "../../../lib/imageSources.ts";

type Props = StoryCopy & {
  image: string;
  ratio: string;
  eyebrow: string;
  illustration: string;
  priority: boolean;
};

export function CultureStory({ image, alt, ratio, eyebrow, title, description, illustration, priority }: Props) {
  return (
    <article className="split culture-story">
      <figure className="photo">
        <div className="culture-frame" style={{ aspectRatio: ratio }} />
        <img src={image} srcSet={imageSources(image)} sizes="(max-width: 767px) 100vw, 50vw"
          alt={alt} width={960} height={476} loading={priority ? "eager" : "lazy"} />
        <figcaption>{illustration}</figcaption>
      </figure>
      <div className="panel panel-plain">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="title-section">{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}
