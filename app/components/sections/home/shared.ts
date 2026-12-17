import type { PageId } from "../../../config/pages.ts";
import type { HomeContent } from "../../../content/index.ts";

export type SectionProps = { copy: HomeContent; to: (id: PageId) => string };

/** Indicator label for photo rotators, from a "{current} / {total}" template (Home, Services). */
export function slideLabel(copy: Pick<HomeContent, "slideLabel">) {
  return (current: number, total: number) =>
    copy.slideLabel.replace("{current}", String(current)).replace("{total}", String(total));
}
