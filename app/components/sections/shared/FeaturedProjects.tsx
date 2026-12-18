import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Arrow } from "../../ui/Arrow.tsx";
import { imageSources } from "../../../lib/imageSources.ts";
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
  /** Button under the project passport: Home links to Portfolio, Portfolio to its tenders on etender.gov.az (external). */
  action?: { label: string; to: string; external?: boolean };
  /** Auto-advance period in ms. */
  interval?: number;
};

/**
 * Project slider: photo and passport side by side (Home "Seçilmiş layihələr", Portfolio).
 * Cross-fades to the next project every `interval` ms while on screen; pauses while keyboard focus is inside,
 * and stops once the visitor uses an arrow.
 */
export function FeaturedProjects({ title, text, location, note, previous, next, examples, illustration, action, interval = 3000 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [paused, setPaused] = useState(false);
  // Once the visitor uses an arrow, autoplay stops for good so they can read at their own pace;
  // from then on the title is announced to screen readers (never on automatic changes)
  const [manual, setManual] = useState(false);
  const count = examples.length;
  const current = examples[index];

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry?.isIntersecting ?? false), { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (manual || !onScreen || paused || count < 2) return;
    const timer = window.setTimeout(() => setIndex((active) => (active + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [index, manual, onScreen, paused, count, interval]);

  if (!current) return null;

  function move(offset: number) {
    setManual(true);
    setIndex((active) => (active + offset + count) % count);
  }

  return (
    <section id="featured-projects" aria-labelledby="projects-title" className="section">
      <SectionIntro id="projects-title" title={title} text={text} />
      <div
        ref={root}
        className="project"
        onFocus={(event) => setPaused(event.target.matches(":focus-visible"))}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
        }}
      >
        <figure className="photo project-photos">
          {examples.map((example, i) => (
            <img
              key={example.id}
              src={example.image}
              srcSet={imageSources(example.image)}
              sizes="(max-width: 767px) 100vw, 60vw"
              alt=""
              loading="lazy"
              width={960}
              height={476}
              data-active={i === index}
            />
          ))}
          <figcaption>{illustration}</figcaption>
        </figure>
        <div className="project-passport">
          <div className="project-nav">
            <button type="button" aria-label={previous} onClick={() => move(-1)}><Arrow direction="left" /></button>
            <span aria-hidden="true">{index + 1} / {count}</span>
            <button type="button" aria-label={next} onClick={() => move(1)}><Arrow /></button>
          </div>
          <p className="eyebrow">{location}</p>
          <div aria-live={manual ? "polite" : "off"} aria-atomic="true">
            <h3 key={current.id} className="title-section project-title">{current.title}</h3>
          </div>
          <p>{note}</p>
          {action && (action.external
            ? <a className="btn" href={action.to} target="_blank" rel="noopener noreferrer">{action.label}</a>
            : <Link className="btn" to={action.to}>{action.label}</Link>)}
        </div>
      </div>
    </section>
  );
}
