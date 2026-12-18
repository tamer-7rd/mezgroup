import { Link } from "react-router";
import { PhotoRotator } from "../../ui/PhotoRotator.tsx";
import { SectionIntro } from "../../ui/SectionIntro.tsx";

export type Story = {
  id: string;
  images: readonly string[];
  eyebrow: string;
  title: string;
  text: string;
  action: { label: string; to: string };
};

type Props = {
  id: string;
  titleId: string;
  title: string;
  text: string;
  stories: readonly Story[];
  /** Caption on the rotating photos. */
  illustration: string;
  indicatorLabel: (current: number, total: number) => string;
  /** When set, each story gets the id `${anchorPrefix}${story.id}` for in-page links. */
  anchorPrefix?: string;
};

/** Intro, then 50/50 blocks of rotating photos and grey panels, photo side alternating (Home segments, Services). */
export function StorySplits({ id, titleId, title, text, stories, illustration, indicatorLabel, anchorPrefix }: Props) {
  return (
    <section id={id} aria-labelledby={titleId} className="section">
      <SectionIntro id={titleId} title={title} text={text} />
      <div>
        {stories.map((story) => (
          <article
            key={story.id}
            id={anchorPrefix ? `${anchorPrefix}${story.id}` : undefined}
            className="split split-story"
          >
            <PhotoRotator images={story.images} label={illustration} indicatorLabel={indicatorLabel} />
            <div className="panel">
              <p className="eyebrow">{story.eyebrow}</p>
              <h3 className="title-section">{story.title}</h3>
              <p>{story.text}</p>
              <Link className="btn" to={story.action.to}>{story.action.label}</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
