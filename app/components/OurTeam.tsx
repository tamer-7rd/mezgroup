import { content, getTeamLevels } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { TeamHierarchy } from "./sections/team/TeamHierarchy.tsx";

export default function OurTeam() {
  const { locale } = usePage();
  const { teamNote, pages } = content[locale].company;
  const { title, description } = pages.team;
  return (
    <div className="company-team site-width">
      <title>{`${title} | MEZ Group`}</title>
      <meta name="description" content={description} />
      <h1 className="title-section">{title}</h1>
      <p className="note">{teamNote}</p>
      <TeamHierarchy levels={getTeamLevels(locale)} />
    </div>
  );
}
