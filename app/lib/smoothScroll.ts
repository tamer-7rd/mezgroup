/**
 * Eased page scrolling for wheel input (mouse wheels and trackpads), without a library.
 * Each wheel step moves a target; the page glides towards it, covering a fixed share of
 * the remaining distance per frame. Touch scrolling, keyboard, the scrollbar, links and
 * nested scroll areas stay native. Off under reduced motion. Returns a cleanup.
 */

// Share of the remaining distance covered per 60 fps frame: smooth, but still responsive
const EASE = 0.14;
const LINE_HEIGHT = 16;

export function smoothWheelScroll() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let target = 0;
  let current = 0;
  let frame = 0;
  let last = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const step = (now: number) => {
    // Something else moved the page (keyboard, scrollbar, anchor, navigation): hand over
    if (Math.abs(window.scrollY - current) > 2) return stop();
    const elapsed = last ? Math.min(64, Math.max(0, now - last)) : 1000 / 60;
    last = now;
    current += (target - current) * (1 - (1 - EASE) ** (elapsed / (1000 / 60)));
    if (Math.abs(target - current) < 0.5) current = target;
    window.scrollTo({ top: current, behavior: "instant" });
    frame = current === target ? 0 : requestAnimationFrame(step);
  };

  const onWheel = (event: WheelEvent) => {
    // Zoom (ctrl/pinch), shift+wheel and horizontal gestures keep their native meaning
    if (event.defaultPrevented || event.ctrlKey || event.shiftKey || reduceMotion.matches) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const unit = event.deltaMode === 1 ? LINE_HEIGHT : event.deltaMode === 2 ? window.innerHeight : 1;
    const delta = event.deltaY * unit;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (!delta || max <= 0 || scrollsInside(event.target, delta)) return;

    event.preventDefault();
    if (!frame) {
      current = target = window.scrollY;
      last = 0;
      frame = requestAnimationFrame(step);
    }
    target = Math.min(max, Math.max(0, target + delta));
  };

  window.addEventListener("wheel", onWheel, { passive: false });
  return () => {
    window.removeEventListener("wheel", onWheel);
    stop();
  };
}

/** True when an element under the pointer (menu panel, map, list) should take the wheel itself. */
function scrollsInside(origin: EventTarget | null, delta: number) {
  for (let element = origin instanceof Element ? origin : null; element && element !== document.body; element = element.parentElement) {
    const { overflowY, overscrollBehaviorY } = getComputedStyle(element);
    if (!/(auto|scroll|overlay)/.test(overflowY) || element.scrollHeight <= element.clientHeight + 1) continue;
    if (overscrollBehaviorY !== "auto") return true;
    const canMove = delta > 0
      ? element.scrollTop + element.clientHeight < element.scrollHeight - 1
      : element.scrollTop > 0;
    if (canMove) return true;
  }
  return false;
}
