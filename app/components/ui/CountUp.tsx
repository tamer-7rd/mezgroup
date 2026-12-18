import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../../lib/prefersReducedMotion.ts";

/**
 * Figure that counts up from zero the first time it scrolls into view, then settles:
 * the suffix rises in and an accent highlight sweeps across the digits (CSS, `data-count`).
 * The pre-rendered HTML holds the final value; the number is driven directly to avoid
 * re-rendering every frame (React owns it as a single text child, so updates stay safe).
 */
export function CountUp({ value, suffix = "+", duration = 1800 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLElement>(null);
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const digits = number.current;
    if (!element || !digits || prefersReducedMotion()) return;
    const render = (current: number) => { digits.textContent = String(current); };
    let frame = 0;
    render(0);
    element.dataset.count = "running";

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        render(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
        else element.dataset.count = "done";
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      render(value);
      delete element.dataset.count;
    };
  }, [value, suffix, duration]);

  return (
    <dd ref={ref}>
      <span className="count-value" ref={number}>{value}</span>
      {suffix && <span className="count-suffix">{suffix}</span>}
    </dd>
  );
}
