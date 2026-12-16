export function Arrow({ direction = "right" }: { direction?: "left" | "right" | "down" }) {
  const rotate = { right: 0, down: 90, left: 180 }[direction];
  return (
    <svg className="arrow" viewBox="0 0 24 12" aria-hidden="true" style={{ rotate: `${rotate}deg` }}>
      <path d="M0 6h22M17 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}
