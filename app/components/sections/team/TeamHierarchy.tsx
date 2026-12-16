import type { getTeamLevels } from "../../../content/index.ts";
import { LogoMark } from "../../layout/Logo.tsx";

export function TeamHierarchy({ levels }: { levels: ReturnType<typeof getTeamLevels> }) {
  return (
    <ol className="team-hierarchy">
      {levels.map(({ level, items }) => (
        <li key={level}>
          <ul className="team-level">
            {items.map(({ id, photo, position, alt }) => (
              <li key={id}>
                <div className="team-portrait">
                  {photo ? <img src={photo} alt={alt ?? ""} loading="lazy" /> : <LogoMark />}
                </div>
                <p>{position}</p>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
