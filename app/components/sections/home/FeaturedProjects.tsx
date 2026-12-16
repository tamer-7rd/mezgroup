import { useState } from "react";
import { Link } from "react-router";
import { Arrow } from "../../ui/Arrow.tsx";
import { Photo } from "../../ui/Photo.tsx";
import { SectionIntro } from "../../ui/SectionIntro.tsx";
import type { SectionProps } from "./shared.ts";

export function FeaturedProjects({ copy, to }: SectionProps) {
  const [index, setIndex] = useState(0);
  const project = copy.projects;
  const count = project.examples.length;
  const current = project.examples[index];
  if (!current) return null;

  function move(offset: number) {
    setIndex((active) => (active + offset + count) % count);
  }

  return (
    <section id="featured-projects" aria-labelledby="projects-title" className="section">
      <SectionIntro id="projects-title" title={project.title} text={project.text} />
      <div className="project">
        <Photo src={current.image} label={copy.illustration} sizes="(max-width: 767px) 100vw, 60vw" />
        <div className="project-passport">
          <div className="project-nav">
            <button type="button" aria-label={project.previous} onClick={() => move(-1)}><Arrow direction="left" /></button>
            <span aria-hidden="true">{index + 1} / {count}</span>
            <button type="button" aria-label={project.next} onClick={() => move(1)}><Arrow /></button>
          </div>
          <p className="eyebrow">{project.location}</p>
          <div aria-live="polite" aria-atomic="true">
            <h3 className="title-section">{current.title}</h3>
          </div>
          <p>{project.note}</p>
          <Link className="btn" to={to("portfolio")}>{project.action}</Link>
        </div>
      </div>
    </section>
  );
}
