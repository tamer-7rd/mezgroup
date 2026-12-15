import { useEffect, useRef, useState, type DragEvent, type MouseEvent, type PointerEvent as ReactPointerEvent, type WheelEvent } from "react";
import { Link } from "react-router";
import type { Locale } from "../config/locales.ts";
import { pages, pagePath, type PageId } from "../config/pages.ts";
import { homeImages, imageSources, placeholderMetrics, type HomeCopy } from "../content/home.ts";
import { instagram, whatsappHref } from "../content/shared.ts";
import { WhatsAppIcon } from "./icons.tsx";
import { cn } from "../lib/cn.ts";
import { LogoMark } from "./layout/Logo.tsx";

type Image = (typeof homeImages)[keyof typeof homeImages];
type SectionProps = { copy: HomeCopy; to: (id: PageId) => string };

function slideLabel(copy: HomeCopy) {
  return (current: number, total: number) =>
    copy.slideLabel.replace("{current}", String(current)).replace("{total}", String(total));
}

function Photo({ src, label, sizes = "(max-width: 767px) 100vw, 50vw", priority = false, className }: {
  src: Image;
  label: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn("photo", className)}>
      <img
        src={src}
        srcSet={imageSources(src)}
        sizes={sizes}
        alt=""
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        width={960}
        height={476}
      />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Cross-fading photo set with bar indicators (after Nowy Styl's rotators).
 * Advances only while on screen and pauses while keyboard focus is inside.
 */
function PhotoRotator({ images, label, indicatorLabel, interval = 3000, sizes = "(max-width: 767px) 100vw, 50vw", className }: {
  images: readonly Image[];
  label: string;
  indicatorLabel: (current: number, total: number) => string;
  interval?: number;
  sizes?: string;
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const [focused, setFocused] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const count = images.length;

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry?.isIntersecting ?? false), { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // A cross-fade is not vestibular motion, so it also runs under reduced motion
    if (!onScreen || focused || count < 2) return;
    // Re-armed on every change, so a manual pick gets the full interval too
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [active, onScreen, focused, count, interval]);

  return (
    <figure
      ref={root}
      className={cn("photo rotator", className)}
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
        setActive((current) => (dx < 0 ? (current + 1) % count : (current - 1 + count) % count));
      }}
      onTouchCancel={() => { swipeStart.current = null; }}
      onFocus={(event) => setFocused(event.target.matches(":focus-visible"))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          srcSet={imageSources(src)}
          sizes={sizes}
          alt=""
          loading="lazy"
          width={960}
          height={476}
          data-active={index === active}
        />
      ))}
      <figcaption>{label}</figcaption>
      <div className="rotator-bars">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            aria-label={indicatorLabel(index + 1, count)}
            aria-current={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </figure>
  );
}

function Arrow({ direction = "right" }: { direction?: "left" | "right" | "down" }) {
  const rotate = { right: 0, down: 90, left: 180 }[direction];
  return (
    <svg className="arrow" viewBox="0 0 24 12" aria-hidden="true" style={{ rotate: `${rotate}deg` }}>
      <path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function SectionIntro({ title, text, id }: { title: string; text?: string; id?: string }) {
  return (
    <header className="section-intro">
      <h2 id={id} className="title-section">{title}</h2>
      {text && <p>{text}</p>}
    </header>
  );
}

function VideoHero({ copy }: SectionProps) {
  return (
    <section id="video-hero" aria-labelledby="home-title">
      <div className="hero">
        <Photo src={homeImages.auditorium} label={copy.poster} sizes="100vw" priority />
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

function SecondHero({ copy, to }: SectionProps) {
  const { eyebrow, title, text, action } = copy.direction;
  return (
    <section id="second-hero" aria-labelledby="direction-title">
      <div className="showcase">
        <Photo src={homeImages.meeting} label={copy.illustration} sizes="100vw" />
        <div className="showcase-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="direction-title" className="title-section">{title}</h2>
          <p>{text}</p>
          <Link className="btn btn-light" to={to("services")}>{action}</Link>
        </div>
      </div>
    </section>
  );
}

/**
 * Figure that counts up from zero the first time it scrolls into view.
 * The pre-rendered HTML holds the final value; the text is driven directly to avoid
 * re-rendering every frame (React owns it as a single text child, so updates stay safe).
 */
function CountUp({ value, suffix = "+", duration = 1800 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    const render = (current: number) => { element.textContent = `${current}${suffix}`; };
    let frame = 0;
    render(0);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        render(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      render(value);
    };
  }, [value, suffix, duration]);

  return <dd ref={ref}>{`${value}${suffix}`}</dd>;
}

function Statistics({ copy }: SectionProps) {
  const { title, items, pending } = copy.statistics;
  return (
    <section id="statistics" aria-labelledby="statistics-title" className="site-width stats">
      <h2 id="statistics-title" className="sr-only">{title}</h2>
      <dl className="stats-list">
        {items.map((label, index) => (
          <div key={label}>
            <dt>{label}</dt>
            <CountUp value={placeholderMetrics[index] ?? 0} />
          </div>
        ))}
      </dl>
      <p className="note">{pending}</p>
    </section>
  );
}

const valueImages = [homeImages.materials, homeImages.meeting, homeImages.chair] as const;

function CompanyValues({ copy }: SectionProps) {
  return (
    <section id="company-values" aria-labelledby="values-title" className="split split-screen">
      <PhotoRotator images={valueImages} label={copy.illustration} indicatorLabel={slideLabel(copy)} />
      <div className="panel">
        <h2 id="values-title" className="title-section">{copy.values.title}</h2>
        <ul className="values">
          {copy.values.items.map(([title, text]) => (
            <li key={title}>
              <h3 className="title-card">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const segmentImages = [
  [homeImages.auditorium, homeImages.meeting, homeImages.materials],
  [homeImages.meeting, homeImages.chair, homeImages.auditorium],
  [homeImages.chair, homeImages.materials, homeImages.meeting],
] as const;
const segmentIds = ["b2g", "b2b", "b2c"] as const;

function CustomerSegments({ copy, to }: SectionProps) {
  const { title, text, action, items } = copy.segments;
  return (
    <section id="customer-segments" aria-labelledby="segments-title" className="section">
      <SectionIntro id="segments-title" title={title} text={text} />
      <div>
        {items.map((item, index) => (
          <article key={segmentIds[index]} className="split split-story">
            <PhotoRotator images={segmentImages[index] ?? [homeImages.chair]} label={copy.illustration} indicatorLabel={slideLabel(copy)} />
            <div className="panel">
              <p className="eyebrow">{item.eyebrow}</p>
              <h3 className="title-section">{item.title}</h3>
              <p>{item.text}</p>
              <Link className="btn" to={to("services")}>{action}</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const projectImages = [homeImages.auditorium, homeImages.meeting, homeImages.chair] as const;

function FeaturedProjects({ copy, to }: SectionProps) {
  const [index, setIndex] = useState(0);
  const project = copy.projects;
  const count = projectImages.length;

  function move(offset: number) {
    setIndex((active) => (active + offset + count) % count);
  }

  return (
    <section id="featured-projects" aria-labelledby="projects-title" className="section">
      <SectionIntro id="projects-title" title={project.title} text={project.text} />
      <div className="project">
        <Photo src={projectImages[index] ?? homeImages.auditorium} label={copy.illustration} sizes="(max-width: 767px) 100vw, 60vw" />
        <div className="project-passport">
          <div className="project-nav">
            <button type="button" aria-label={project.previous} onClick={() => move(-1)}><Arrow direction="left" /></button>
            <span aria-hidden="true">{index + 1} / {count}</span>
            <button type="button" aria-label={project.next} onClick={() => move(1)}><Arrow /></button>
          </div>
          <p className="eyebrow">{project.location}</p>
          <div aria-live="polite" aria-atomic="true">
            <h3 className="title-section">{project.examples[index]}</h3>
          </div>
          <p>{project.note}</p>
          <Link className="btn" to={to("portfolio")}>{project.action}</Link>
        </div>
      </div>
    </section>
  );
}

const categoryImages = [homeImages.meeting, homeImages.chair, homeImages.auditorium, homeImages.materials] as const;

const DRAG_THRESHOLD = 6;
/** Pointer samples newer than this feed the release velocity. */
const VELOCITY_WINDOW = 100;

type Sample = { x: number; time: number };

/**
 * Mouse drag for a native horizontal scroller plus a slim custom scrollbar.
 * Moves are written once per frame; on release a single eased glide carries the
 * momentum onto the nearest card (no CSS smooth-scroll racing scroll-snap).
 * Touch and trackpads keep native scrolling; keyboard users reach cards via Tab.
 */
function useDragScroll() {
  const list = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const drag = useRef({ pointer: -1, startX: 0, startScroll: 0, moved: false, samples: [] as Sample[] });
  const frame = useRef(0);
  const target = useRef(0);

  useEffect(() => {
    const element = list.current;
    const track = bar.current;
    if (!element || !track) return;

    const sync = () => {
      const { scrollLeft, scrollWidth, clientWidth } = element;
      const overflow = scrollWidth - clientWidth > 1;
      track.dataset.hidden = String(!overflow);
      track.style.setProperty("--thumb-size", `${(clientWidth / scrollWidth) * 100}%`);
      track.style.setProperty("--thumb-offset", `${(scrollLeft / scrollWidth) * 100}%`);
    };

    sync();
    element.addEventListener("scroll", sync, { passive: true });
    const observer = new ResizeObserver(sync);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", sync);
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function stopMotion() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }

  /** Hands the list back to native scroll-snap; only called when resting on a card. */
  function release(element: HTMLUListElement) {
    stopMotion();
    element.removeAttribute("data-dragging");
  }

  /** Card start positions, measured against the list's own padding. */
  function stops(element: HTMLUListElement) {
    const start = element.getBoundingClientRect().left + parseFloat(getComputedStyle(element).paddingLeft);
    const max = element.scrollWidth - element.clientWidth;
    return Array.from(element.children, (child) =>
      Math.min(max, Math.max(0, element.scrollLeft + child.getBoundingClientRect().left - start)),
    );
  }

  /** Pointer speed in px/ms over the last few samples; zero if the pointer paused before release. */
  function releaseVelocity(samples: Sample[], now: number) {
    const last = samples.at(-1);
    const first = samples.find((sample) => now - sample.time <= VELOCITY_WINDOW);
    if (!last || !first || now - last.time > 50 || last.time === first.time) return 0;
    return (last.x - first.x) / (last.time - first.time);
  }

  function glide(element: HTMLUListElement, velocity: number) {
    const from = element.scrollLeft;
    const projected = from - velocity * 280;
    const to = stops(element).reduce((best, stop) => (Math.abs(stop - projected) < Math.abs(best - projected) ? stop : best), 0);
    const distance = to - from;
    if (Math.abs(distance) < 0.5 || prefersReducedMotion()) {
      element.scrollLeft = to;
      release(element);
      return;
    }
    // easeOutCubic starts at 3 × average speed, so this duration continues the throw seamlessly
    const speed = Math.abs(velocity);
    const duration = Math.min(900, Math.max(380, speed > 0.05 ? (3 * Math.abs(distance)) / speed : 520));
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      element.scrollLeft = from + distance * (1 - (1 - progress) ** 3);
      if (progress < 1) frame.current = requestAnimationFrame(step);
      else release(element);
    };
    stopMotion();
    frame.current = requestAnimationFrame(step);
  }

  const listProps = {
    onPointerDown(event: ReactPointerEvent<HTMLUListElement>) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      // Catching a gliding list continues from where it is
      stopMotion();
      drag.current = {
        pointer: event.pointerId,
        startX: event.clientX,
        startScroll: event.currentTarget.scrollLeft,
        moved: false,
        samples: [{ x: event.clientX, time: event.timeStamp }],
      };
    },
    onPointerMove(event: ReactPointerEvent<HTMLUListElement>) {
      const state = drag.current;
      if (state.pointer !== event.pointerId) return;
      const element = event.currentTarget;
      const distance = event.clientX - state.startX;
      if (!state.moved) {
        if (Math.abs(distance) < DRAG_THRESHOLD) return;
        state.moved = true;
        element.setPointerCapture(event.pointerId);
        element.dataset.dragging = "true";
      }
      state.samples.push({ x: event.clientX, time: event.timeStamp });
      if (state.samples.length > 12) state.samples.shift();
      target.current = state.startScroll - distance;
      if (!frame.current) {
        frame.current = requestAnimationFrame(() => {
          frame.current = 0;
          element.scrollLeft = target.current;
        });
      }
    },
    onPointerUp(event: ReactPointerEvent<HTMLUListElement>) {
      const state = drag.current;
      if (state.pointer !== event.pointerId) return;
      state.pointer = -1;
      const element = event.currentTarget;
      if (!state.moved) {
        // A click on a gliding list stops it; let snap take over again
        if (element.dataset.dragging) glide(element, 0);
        return;
      }
      stopMotion();
      element.scrollLeft = target.current;
      glide(element, releaseVelocity(state.samples, event.timeStamp));
      // The click that follows this pointerup is swallowed below; afterwards clicks work again
      window.setTimeout(() => { state.moved = false; }, 0);
    },
    onPointerCancel(event: ReactPointerEvent<HTMLUListElement>) {
      drag.current.pointer = -1;
      glide(event.currentTarget, 0);
    },
    onWheel(event: WheelEvent<HTMLUListElement>) {
      // Trackpad/wheel input wins over a running glide
      if (frame.current && drag.current.pointer === -1) release(event.currentTarget);
    },
    onClickCapture(event: MouseEvent) {
      // A drag must not open the card it ended on
      if (drag.current.moved) {
        event.preventDefault();
        event.stopPropagation();
        drag.current.moved = false;
      }
    },
    onDragStart(event: DragEvent) {
      event.preventDefault();
    },
  };

  const barProps = {
    onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
      const element = list.current;
      if (!element || event.button !== 0) return;
      stopMotion();
      const track = event.currentTarget;
      const rect = track.getBoundingClientRect();
      const ratio = element.scrollWidth / rect.width;
      const thumbWidth = (element.clientWidth / element.scrollWidth) * rect.width;
      const onThumb = event.target instanceof HTMLElement && event.target.classList.contains("scrollbar-thumb");
      // Clicking the track centres the thumb there; dragging then follows the pointer
      if (!onThumb) element.scrollLeft = (event.clientX - rect.left - thumbWidth / 2) * ratio;
      const startX = event.clientX;
      const startScroll = element.scrollLeft;
      track.setPointerCapture(event.pointerId);
      element.dataset.dragging = "true";
      track.dataset.active = "true";

      const move = (moveEvent: PointerEvent) => {
        element.scrollLeft = startScroll + (moveEvent.clientX - startX) * ratio;
      };
      const end = () => {
        track.removeEventListener("pointermove", move);
        track.removeAttribute("data-active");
        glide(element, 0);
      };
      track.addEventListener("pointermove", move);
      track.addEventListener("pointerup", end, { once: true });
      track.addEventListener("pointercancel", end, { once: true });
    },
  };

  return { list, bar, listProps, barProps };
}

function ProductCategories({ copy, to }: SectionProps) {
  const { title, action, items } = copy.categories;
  const { list, bar, listProps, barProps } = useDragScroll();
  return (
    <section id="product-categories" aria-labelledby="categories-title" className="section">
      <header className="categories-head">
        <h2 id="categories-title" className="title-section">{title}</h2>
        <a className="text-link" href={instagram.url} target="_blank" rel="noopener noreferrer">
          Instagram {instagram.handle}
        </a>
      </header>
      <ul ref={list} className="categories" {...listProps}>
        {items.map((name, index) => (
          <li key={name}>
            <Link className="category" to={to("products")} draggable={false}>
              <Photo src={categoryImages[index] ?? homeImages.chair} label={copy.illustration} sizes="(max-width: 767px) 80vw, 40vw" />
              <span className="category-copy">
                <h3 className="title-card">{name}</h3>
                <span className="btn btn-light">{action}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="categories-bar">
        <div ref={bar} className="scrollbar" aria-hidden="true" {...barProps}>
          <span className="scrollbar-thumb" />
        </div>
      </div>
    </section>
  );
}

function BrandCulture({ copy, to }: SectionProps) {
  const { title, text, action } = copy.culture;
  return (
    <section id="brand-culture" aria-labelledby="culture-title" className="section split">
      <Photo src={homeImages.materials} label={copy.illustration} className="photo-mono" />
      <div className="panel panel-plain">
        <h2 id="culture-title" className="title-section">{title}</h2>
        <p>{text}</p>
        <Link className="btn" to={to("culture")}>{action}</Link>
      </div>
    </section>
  );
}

const teamSlots = ["first", "second", "third", "fourth"] as const;

function Team({ copy, to }: SectionProps) {
  const { title, name, role, pending, action } = copy.team;
  return (
    <section id="team" aria-labelledby="team-title" className="site-width section">
      <SectionIntro id="team-title" title={title} />
      <ul className="team">
        {teamSlots.map((slot) => (
          <li key={slot}>
            <div className="team-portrait"><LogoMark /></div>
            <p className="team-name">{name}</p>
            <span className="tag">{role}</span>
          </li>
        ))}
      </ul>
      <p className="note">{pending}</p>
      <div className="mt-8 flex justify-center">
        <Link className="btn" to={to("about")}>{action}</Link>
      </div>
    </section>
  );
}

function ContactCTA({ copy, path }: SectionProps & { path: string }) {
  const { title, text, whatsapp } = copy.contact;
  return (
    <section id="contact-cta" aria-labelledby="contact-title" className="site-width section">
      <div className="contact">
        <h2 id="contact-title" className="title-section">{title}</h2>
        <p>{text}</p>
        <a
          className="btn btn-whatsapp"
          href={whatsappHref(copy.whatsappMessage(path))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            // The absolute page address is only known in the browser
            event.currentTarget.href = whatsappHref(copy.whatsappMessage(window.location.href));
          }}
        >
          <WhatsAppIcon />
          {whatsapp}
        </a>
      </div>
    </section>
  );
}

export function Home({ locale, copy }: { locale: Locale; copy: HomeCopy }) {
  function to(id: PageId) {
    const page = pages.find((entry) => entry.id === id);
    return page ? pagePath(locale, page) : `/${locale}`;
  }
  const props = { copy, to };
  return (
    <main className="home">
      <VideoHero {...props} />
      <SecondHero {...props} />
      <Statistics {...props} />
      <CompanyValues {...props} />
      <CustomerSegments {...props} />
      <FeaturedProjects key={locale} {...props} />
      <ProductCategories {...props} />
      <BrandCulture {...props} />
      <Team {...props} />
      <ContactCTA {...props} path={`/${locale}`} />
    </main>
  );
}
