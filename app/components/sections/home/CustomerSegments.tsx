import { StorySplits } from "../shared/StorySplits.tsx";
import { slideLabel, type SectionProps } from "./shared.ts";

export function CustomerSegments({ copy, to }: SectionProps) {
  const { title, text, action, items } = copy.segments;
  return (
    <StorySplits
      id="customer-segments"
      titleId="segments-title"
      title={title}
      text={text}
      stories={items.map((item) => ({ ...item, action: { label: action, to: to("services") } }))}
      illustration={copy.illustration}
      indicatorLabel={slideLabel(copy)}
    />
  );
}
