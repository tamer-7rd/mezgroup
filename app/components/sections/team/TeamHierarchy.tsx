import { TeamMember, type TeamMemberProps } from "../../ui/TeamMember.tsx";

type Props = { levels: readonly { level: number; items: readonly (TeamMemberProps & { id: string })[] }[] };

export function TeamHierarchy({ levels }: Props) {
  return (
    <ol className="team-hierarchy">
      {levels.map(({ level, items }) => (
        <li key={level}>
          <ul className="team-level">
            {items.map(({ id, ...member }) => (
              <li key={id}><TeamMember {...member} sizes="(max-width: 35.99rem) 42vw, min(26vw, 16rem)" /></li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
