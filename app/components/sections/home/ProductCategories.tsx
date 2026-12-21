import { useEffect, useRef, type DragEvent, type MouseEvent, type PointerEvent as ReactPointerEvent, type WheelEvent } from "react";
import { prefersReducedMotion } from "../../../lib/prefersReducedMotion.ts";
import { Link } from "react-router";
import { Photo } from "../../ui/Photo.tsx";
import type { SectionProps } from "./shared.ts";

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

export function ProductCategories({ copy, to }: SectionProps) {
  const { instagram } = copy;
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
        {items.map(({ id, name, image }) => (
          <li key={id}>
            <Link className="category" to={`${to("products")}#product-${id}`} draggable={false}>
              <Photo src={image} sizes="(max-width: 47.99rem) min(70vw, 22rem), min(36vw, 36rem)" />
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
