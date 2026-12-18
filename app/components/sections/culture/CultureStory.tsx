import type { StoryCopy } from "../../../content/shared.ts";
import { imageProps, type ResponsiveImage } from "../../../lib/imageSources.ts";

type Props = StoryCopy & {
  image: ResponsiveImage;
  ratio: string;
  eyebrow: string;
  priority: boolean;
};

export function CultureStory({ image, alt, ratio, eyebrow, title, description, priority }: Props) {
  return (
    <article className="split culture-story">
      <figure className="photo">
        <div className="culture-frame" style={{ aspectRatio: ratio }} />
        <img {...imageProps(image)} sizes="(max-width: 767px) 100vw, 50vw"
          alt={alt} loading={priority ? "eager" : "lazy"} />
      </figure>
      <div className="panel panel-plain">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="title-section">{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}
