import { useEffect, useRef, useState } from "react";
import { imageProps, imageSources, type ResponsiveImage } from "../../lib/imageSources.ts";
import { cn } from "../../lib/cn.ts";

/**
 * Cross-fading photo set with bar indicators (after Nowy Styl's rotators).
 * Advances only while on screen and pauses while keyboard focus is inside.
 * `mobile` (same order as `images`) swaps in portrait crops on phones held upright, as in Photo.
 */
export function PhotoRotator({ images, mobile, mobileSizes = "100vw", indicatorLabel, interval = 3000, sizes = "(max-width: 767px) 100vw, 50vw", className }: {
  images: readonly ResponsiveImage[];
  mobile?: readonly ResponsiveImage[];
  mobileSizes?: string;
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
      {images.map((src, index) => {
        const image = (
          <img
            key={src.path}
            {...imageProps(src)}
            sizes={sizes}
            alt=""
            loading="lazy"
            data-active={index === active}
          />
        );
        const portrait = mobile?.[index];
        return portrait ? (
          <picture key={src.path}>
            <source
              media="(max-width: 47.99rem) and (orientation: portrait)"
              srcSet={imageSources(portrait)}
              sizes={mobileSizes}
              width={portrait.width}
              height={portrait.height}
            />
            {image}
          </picture>
        ) : image;
      })}
      <div className="rotator-bars">
        {images.map((src, index) => (
          <button
            key={src.path}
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
