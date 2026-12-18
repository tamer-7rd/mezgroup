import { imageProps, type ResponsiveImage } from "../../lib/imageSources.ts";

export type TeamMemberProps = { photo: ResponsiveImage; name: string; position: string; alt: string };

/** Portrait, name and position shared by Home Team and Our Team. */
export function TeamMember({ photo, name, position, alt, sizes }: TeamMemberProps & { sizes: string }) {
  return (
    <>
      <div className="team-portrait">
        <img {...imageProps(photo)} sizes={sizes} alt={alt} loading="lazy" />
      </div>
      <p className="team-name">{name}</p>
      <span className="tag">{position}</span>
    </>
  );
}
