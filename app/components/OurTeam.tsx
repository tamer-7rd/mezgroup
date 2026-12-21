import { content, getTeamLevels } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { TeamHierarchy } from "./sections/team/TeamHierarchy.tsx";

export default function OurTeam() {
  const { locale } = usePage();
  const { pages } = content[locale].company;
  const { title } = pages.team;
  return (
    <div className="company-team site-width">
      <h1 className="title-section">{title}</h1>
      <TeamHierarchy levels={getTeamLevels(locale)} />
    </div>
  );
}
