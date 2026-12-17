import { LogoMark } from "../layout/Logo.tsx";

export type TeamMemberProps = { photo: string | null; name: string; position: string; alt?: string };

/** Portrait, name and position; shared by Home Team and Our Team. */
export function TeamMember({ photo, name, position, alt }: TeamMemberProps) {
  return (
    <>
      <div className="team-portrait">
        {/* validate:content requires alt in every language once a photo is set */}
        {photo ? <img src={photo} alt={alt ?? ""} loading="lazy" /> : <LogoMark />}
      </div>
      <p className="team-name">{name}</p>
      <span className="tag">{position}</span>
    </>
  );
}
