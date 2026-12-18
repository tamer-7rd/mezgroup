import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { Arrow } from "../../ui/Arrow.tsx";
import { imageProps, type ResponsiveImage } from "../../../lib/imageSources.ts";
import { SectionIntro } from "../../ui/SectionIntro.tsx";

export type ProjectExample = { id: string; image: ResponsiveImage; title: string; description: string };

type Props = {
  title: string;
  text: string;
  /** Accessible names of the arrow buttons. */
  previous: string;
  next: string;
  examples: readonly ProjectExample[];
  /** Button under the project passport: Home links to Portfolio, Portfolio to its tenders on etender.gov.az (external). */
  action?: { label: string; to: string; external?: boolean };
  /** Auto-advance period in ms. */
  interval?: number;
};

/**
 * Project slider: photo and passport side by side (Home "Seçilmiş layihələr", Portfolio).
 * Cross-fades to the next project every `interval` ms while on screen; pauses while keyboard focus is inside,
 * and stops once the visitor uses an arrow or swipes the photo on a touch screen.
 */
export function FeaturedProjects({ title, text, previous, next, examples, action, interval = 3000 }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [target, setTarget] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [paused, setPaused] = useState(false);
  // Once the visitor uses an arrow, autoplay stops for good so they can read at their own pace;
  // from then on the title is announced to screen readers (never on automatic changes)
  const [manual, setManual] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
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
    if (manual || !onScreen || paused || target !== index || count < 2) return;
    const timer = window.setTimeout(() => setTarget((index + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [index, target, manual, onScreen, paused, count, interval]);

  useEffect(() => {
    if (target === index) return;
    const image = root.current?.querySelectorAll<HTMLImageElement>(".project-photos img")[target];
    if (!image) return;

    // Home is far below the fold: if its lazy image is still arriving, keep
    // the current slide until the replacement can actually be painted.
    let cancelled = false;
    void image.decode().then(
      () => { if (!cancelled) setIndex(target); },
      () => { if (!cancelled) setTarget(index); },
    );
    return () => { cancelled = true; };
  }, [index, target]);

  if (!current) return null;

  function move(offset: number) {
    setManual(true);
    setTarget((pending) => (pending + offset + count) % count);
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
        <figure
          className="photo project-photos"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            swipeStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchEnd={(event) => {
            const start = swipeStart.current;
            const touch = event.changedTouches[0];
            swipeStart.current = null;
            if (!start || !touch || count < 2) return;
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;
            // Horizontal swipe only; vertical movement stays a normal page scroll
            if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
            move(dx < 0 ? 1 : -1);
          }}
          onTouchCancel={() => { swipeStart.current = null; }}
        >
          {examples.map((example, i) => (
            <img
              key={example.id}
              {...imageProps(example.image)}
              sizes="(max-width: 1023px) 100vw, 60vw"
              alt=""
              loading={i === target && target !== index ? "eager" : "lazy"}
              data-active={i === index}
            />
          ))}
        </figure>
        <div className="project-passport">
          <div className="project-nav">
            <button type="button" aria-label={previous} onClick={() => move(-1)}><Arrow direction="left" /></button>
            <span aria-hidden="true">{index + 1} / {count}</span>
            <button type="button" aria-label={next} onClick={() => move(1)}><Arrow /></button>
          </div>
          <div className="project-copies" aria-live={manual ? "polite" : "off"} aria-atomic="true">
            {examples.map((example) => (
              <div key={example.id} className="project-copy" aria-hidden={example !== current}>
                <h3 className="title-section project-title">{example.title}</h3>
                <p className="project-description">{example.description}</p>
              </div>
            ))}
          </div>
          {action && (action.external
            ? <a className="btn" href={action.to} target="_blank" rel="noopener noreferrer">{action.label}</a>
            : <Link className="btn" to={action.to}>{action.label}</Link>)}
        </div>
      </div>
    </section>
  );
}
