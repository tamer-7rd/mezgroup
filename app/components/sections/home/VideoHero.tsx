import { Arrow } from "../../ui/Arrow.tsx";
import { Photo } from "../../ui/Photo.tsx";
import type { SectionProps } from "./shared.ts";

export function VideoHero({ copy }: SectionProps) {
  return (
    <section id="video-hero" aria-labelledby="home-title">
      <div className="hero">
        <Photo src={copy.images.auditorium} label={copy.poster} sizes="100vw" priority />
        <div className="hero-copy">
          <h1 id="home-title" className="hero-title">MEZ Group</h1>
          <p className="hero-tag">{copy.tagline}</p>
        </div>
        <a className="hero-scroll" href="#second-hero" aria-label={copy.scrollDown}>
          <Arrow direction="down" />
        </a>
      </div>
    </section>
  );
}
