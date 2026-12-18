import { CountUp } from "../../ui/CountUp.tsx";
import type { StatisticsContent } from "../../../content/index.ts";

export function Statistics({ title, items, note }: StatisticsContent) {
  return (
    <section id="statistics" aria-labelledby="statistics-title" className="site-width stats">
      <h2 id="statistics-title" className="sr-only">{title}</h2>
      <dl className="stats-list">
        {items.map(({ id, label, value, suffix }) => (
          <div key={id}>
            <dt>{label}</dt>
            <CountUp value={value} suffix={suffix} />
          </div>
        ))}
      </dl>
      <p className="note">{note}</p>
    </section>
  );
}
