import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.ts";

/**
 * Figure that counts up from zero the first time it scrolls into view.
 * The pre-rendered HTML holds the final value; the text is driven directly to avoid
 * re-rendering every frame (React owns it as a single text child, so updates stay safe).
 */
export function CountUp({ value, suffix = "+", duration = 1800 }: { value: number; suffix?: string; duration?: number }) {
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
