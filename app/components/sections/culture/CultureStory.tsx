import type { StoryCopy } from "../../../content/shared.ts";
import { imageProps, type ResponsiveImage } from "../../../lib/imageSources.ts";
import { useSlideshow } from "../../../lib/useSlideshow.ts";

type Props = StoryCopy & {
  images: readonly ResponsiveImage[];
  ratio: string;
  eyebrow: string;
  priority: boolean;
};

/** Several images cross-fade on their own (no indicators or controls); the first one carries the alt text. */
export function CultureStory({ images, alt, ratio, eyebrow, title, description, priority }: Props) {
  const [figure, active] = useSlideshow<HTMLElement>(images.length, 2500);
  return (
    <article className="split culture-story">
      <figure className="photo" ref={figure}>
        <div className="culture-frame" style={{ aspectRatio: ratio }} />
        {images.map((image, index) => (
          <img
            key={image.path}
            {...imageProps(image)}
            sizes="(max-width: 767px) 100vw, 50vw"
            alt={index === 0 ? alt : ""}
            loading={priority && index === 0 ? "eager" : "lazy"}
            data-active={images.length > 1 ? index === active : undefined}
          />
        ))}
      </figure>
      <div className="panel panel-plain">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="title-section">{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}
