import { Link } from "react-router";
import { SectionIntro } from "../../ui/SectionIntro.tsx";
import { TeamMember } from "../../ui/TeamMember.tsx";
import type { SectionProps } from "./shared.ts";

export function Team({ copy, to }: SectionProps) {
  const { title, members, pending, action } = copy.team;
  return (
    <section id="team" aria-labelledby="team-title" className="site-width section">
      <SectionIntro id="team-title" title={title} />
      <ul className="team">
        {members.map(({ id, ...member }) => (
          <li key={id}><TeamMember {...member} /></li>
        ))}
      </ul>
      <p className="note">{pending}</p>
      <div className="mt-8 flex justify-center">
        <Link className="btn" to={to("team")}>{action}</Link>
      </div>
    </section>
  );
}
