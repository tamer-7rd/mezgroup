import { useState } from "react";
import { Link } from "react-router";
import { Arrow } from "../../ui/Arrow.tsx";
import { Photo } from "../../ui/Photo.tsx";
import { SectionIntro } from "../../ui/SectionIntro.tsx";

export type ProjectExample = { id: string; image: string; title: string };

type Props = {
  title: string;
  text: string;
  location: string;
  note: string;
  /** Accessible names of the arrow buttons. */
  previous: string;
  next: string;
  examples: readonly ProjectExample[];
  /** Caption on the photo. */
  illustration: string;
  /** Button under the project passport: Home links to Portfolio, Portfolio itself has none. */
  action?: { label: string; to: string };
};

/** Project slider with arrows: photo and passport side by side (Home "Seçilmiş layihələr", Portfolio). */
export function FeaturedProjects({ title, text, location, note, previous, next, examples, illustration, action }: Props) {
  const [index, setIndex] = useState(0);
  const count = examples.length;
  const current = examples[index];
  if (!current) return null;

  function move(offset: number) {
    setIndex((active) => (active + offset + count) % count);
  }

  return (
    <section id="featured-projects" aria-labelledby="projects-title" className="section">
      <SectionIntro id="projects-title" title={title} text={text} />
      <div className="project">
        <Photo src={current.image} label={illustration} sizes="(max-width: 767px) 100vw, 60vw" />
        <div className="project-passport">
          <div className="project-nav">
            <button type="button" aria-label={previous} onClick={() => move(-1)}><Arrow direction="left" /></button>
            <span aria-hidden="true">{index + 1} / {count}</span>
            <button type="button" aria-label={next} onClick={() => move(1)}><Arrow /></button>
          </div>
          <p className="eyebrow">{location}</p>
          <div aria-live="polite" aria-atomic="true">
            <h3 className="title-section">{current.title}</h3>
          </div>
          <p>{note}</p>
          {action && <Link className="btn" to={action.to}>{action.label}</Link>}
        </div>
      </div>
    </section>
  );
}
