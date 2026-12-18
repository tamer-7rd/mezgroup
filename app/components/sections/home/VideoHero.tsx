import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { imageProps, imageSources } from "../../../lib/imageSources.ts";
import { Arrow } from "../../ui/Arrow.tsx";
import type { SectionProps } from "./shared.ts";

type Variant = keyof SectionProps["copy"]["images"]["heroVideo"];

// The variant closest to the screen's shape: 9:16 up to 2:3, 4:5 up to 6:5, wider gets 16:9.
// Shared by the poster <source>s and the script that picks the video.
const queries = [
  ["mobile", "(max-aspect-ratio: 2/3)"],
  ["tablet", "(max-aspect-ratio: 6/5)"],
] as const satisfies readonly (readonly [Variant, string])[];

const coverSizes = { mobile: "9 / 16", tablet: "4 / 5", desktop: "16 / 9" } as const;
const sizes = (variant: Variant) => `max(100vw, calc((100svh - 4rem) * ${coverSizes[variant]}))`;

function currentVariant(): Variant {
  return queries.find(([, query]) => window.matchMedia(query).matches)?.[0] ?? "desktop";
}

/**
 * The first-frame poster renders in the HTML; the video loads only after hydration,
 * and not at all under reduced motion or Save-Data until the visitor presses play.
 */
export function VideoHero({ copy, to }: SectionProps) {
  const media = copy.images.heroVideo;
  const video = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // React does not reliably reflect `muted`, and autoplay needs it set before play().
    element.muted = true;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches || connection?.saveData === true;
    if (!calm) {
      element.src = media[currentVariant()].video;
      element.play().catch(() => {});
    }

    // Rotating a tablet or resizing the window switches to the matching variant.
    const lists = queries.map(([, query]) => window.matchMedia(query));
    const onChange = () => {
      const next = media[currentVariant()].video;
      if (!element.getAttribute("src") || element.getAttribute("src") === next) return;
      const resume = !element.paused;
      setReady(false);
      element.src = next;
      if (resume) element.play().catch(() => {});
    };
    lists.forEach((list) => list.addEventListener("change", onChange));
    return () => lists.forEach((list) => list.removeEventListener("change", onChange));
  }, [media]);

  function toggle() {
    const element = video.current;
    if (!element) return;
    if (!element.paused) {
      element.pause();
      return;
    }
    if (!element.getAttribute("src")) element.src = media[currentVariant()].video;
    element.play().catch(() => {});
  }

  return (
    <section id="video-hero" aria-labelledby="home-title">
      <div className="hero">
        <div className="photo hero-media">
          <picture>
            {queries.map(([variant, query]) => (
              <source
                key={variant}
                media={query}
                srcSet={imageSources(media[variant].poster)}
                sizes={sizes(variant)}
                width={media[variant].poster.width}
                height={media[variant].poster.height}
              />
            ))}
            <img
              {...imageProps(media.desktop.poster)}
              sizes={sizes("desktop")}
              alt=""
              loading="eager"
              fetchPriority="high"
            />
          </picture>
          <video
            ref={video}
            className="hero-video"
            data-ready={ready}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => { setReady(true); setPlaying(true); }}
            onPause={() => setPlaying(false)}
          />
        </div>
        <div className="hero-copy">
          <h1 id="home-title" className="hero-title">{copy.heroTitle}</h1>
          <p className="hero-tag">{copy.tagline}</p>
          <Link className="btn btn-light hero-action" to={to("about")}>{copy.heroAction}</Link>
        </div>
        <button
          type="button"
          className="hero-control hero-toggle"
          aria-label={playing ? copy.videoPause : copy.videoPlay}
          onClick={toggle}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {playing
              ? <path d="M5 3v10M11 3v10" fill="none" stroke="currentColor" strokeWidth="1.5" />
              : <path d="M5 2.5v11l8.5-5.5z" fill="currentColor" />}
          </svg>
        </button>
        <a className="hero-control hero-scroll" href="#second-hero" aria-label={copy.scrollDown}>
          <Arrow direction="down" />
        </a>
      </div>
    </section>
  );
}
