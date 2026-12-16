import { LogoMark } from "../../layout/Logo.tsx";
import { Link } from "react-router";
import { SectionIntro } from "../../ui/SectionIntro.tsx";
import type { SectionProps } from "./shared.ts";

const teamSlots = ["first", "second", "third", "fourth"] as const;

export function Team({ copy, to }: SectionProps) {
  const { title, name, role, pending, action } = copy.team;
  return (
    <section id="team" aria-labelledby="team-title" className="site-width section">
      <SectionIntro id="team-title" title={title} />
      <ul className="team">
        {teamSlots.map((slot) => (
          <li key={slot}>
            <div className="team-portrait"><LogoMark /></div>
            <p className="team-name">{name}</p>
            <span className="tag">{role}</span>
          </li>
        ))}
      </ul>
      <p className="note">{pending}</p>
      <div className="mt-8 flex justify-center">
        <Link className="btn" to={to("about")}>{action}</Link>
      </div>
    </section>
  );
}
