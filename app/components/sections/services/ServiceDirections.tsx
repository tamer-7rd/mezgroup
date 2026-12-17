import type { ServiceDirectionId } from "../../../content/shared.ts";
import { LogoMark } from "../../layout/Logo.tsx";

type Direction = { id: ServiceDirectionId; title: string; text: string };
type Props = { directions: readonly Direction[]; photoPlaceholder: string };

/** Service directions as 50/50 blocks alternating photo and text; empty photo slots until photos are approved. */
export function ServiceDirections({ directions, photoPlaceholder }: Props) {
  return (
    <div className="site-width section services-directions">
      {directions.map((direction, index) => (
        <article key={direction.id} className="split" aria-labelledby={`service-${direction.id}`}>
          <figure className="photo photo-placeholder">
            <LogoMark />
            <figcaption>{photoPlaceholder}</figcaption>
          </figure>
          <div className="panel panel-plain">
            <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
            <h2 id={`service-${direction.id}`} className="title-section">{direction.title}</h2>
            <p>{direction.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
