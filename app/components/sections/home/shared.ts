import type { PageId } from "../../../config/pages.ts";
import type { HomeContent } from "../../../content/index.ts";

export type SectionProps = { copy: HomeContent; to: (id: PageId) => string };

export function slideLabel(copy: HomeContent) {
  return (current: number, total: number) =>
    copy.slideLabel.replace("{current}", String(current)).replace("{total}", String(total));
}
