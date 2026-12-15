import { useId } from "react";
import { cn } from "../../lib/cn.ts";

/**
 * MG monogram rebuilt as vector from "Minimalist White MG Logo with MEZ Group.png"
 * (circle fits of the original strokes, verified against the PNG).
 */
export function LogoMark({ className }: { className?: string }) {
  const clip = useId();
  return (
    <svg
      className={cn("logo-mark", className)}
      viewBox="140 168 1012 742"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clip}>
          <rect x="142" y="0" width="581" height="469" />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="44">
        <path d="M164 200V856" />
        <g clipPath={`url(#${clip})`}>
          <path d="M701 200V469" />
          <path d="M120 189.4A378.7 378.7 0 0 1 430.2 500" />
          <path d="M413.1 500A415.1 415.1 0 0 1 745 188.2" />
        </g>
        <path d="M1125.5 543.8A341 341 0 0 1 446.9 591.8" />
        <path d="M846 219.4A279.8 279.8 0 0 1 1027.4 379.3" />
      </g>
      <rect x="879" y="520" width="270" height="45" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("logo", className)}>
      <LogoMark />
      <span className="logo-text">MEZ Group</span>
    </span>
  );
}
