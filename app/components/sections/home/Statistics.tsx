import { CountUp } from "../../ui/CountUp.tsx";
import type { SectionProps } from "./shared.ts";

export function Statistics({ copy }: SectionProps) {
  const { title, items, pending } = copy.statistics;
  return (
    <section id="statistics" aria-labelledby="statistics-title" className="site-width stats">
      <h2 id="statistics-title" className="sr-only">{title}</h2>
      <dl className="stats-list">
        {items.map(({ id, label, value }) => (
          <div key={id}>
            <dt>{label}</dt>
            <CountUp value={value} />
          </div>
        ))}
      </dl>
      <p className="note">{pending}</p>
    </section>
  );
}
