import { Link } from "react-router";
import { SectionIntro } from "../../ui/SectionIntro.tsx";
import { TeamMember } from "../../ui/TeamMember.tsx";
import type { SectionProps } from "./shared.ts";

export function Team({ copy, to }: SectionProps) {
  const { title, members, action } = copy.team;
  return (
    <section id="team" aria-labelledby="team-title" className="site-width section">
      <SectionIntro id="team-title" title={title} />
      <ul className="team">
        {members.map(({ id, ...member }) => (
          <li key={id}><TeamMember {...member} sizes="(max-width: 47.99rem) 46vw, min(23vw, 21.375rem)" /></li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <Link className="btn" to={to("team")}>{action}</Link>
      </div>
    </section>
  );
}
