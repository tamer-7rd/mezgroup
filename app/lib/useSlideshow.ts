import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "./prefersReducedMotion.ts";

/**
 * Index of the slide to show, advancing on its own while the element is on screen.
 * No controls by design; under reduced motion it stays on the first slide.
 */
export function useSlideshow<T extends HTMLElement>(count: number, interval: number) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || count < 2 || prefersReducedMotion()) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry?.isIntersecting) {
        timer = window.setInterval(() => setActive((current) => (current + 1) % count), interval);
      }
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [count, interval]);

  return [ref, active] as const;
}
