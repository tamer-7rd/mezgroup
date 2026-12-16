import { imageSources } from "../../lib/imageSources.ts";
import { cn } from "../../lib/cn.ts";

export function Photo({ src, label, sizes = "(max-width: 767px) 100vw, 50vw", priority = false, className }: {
  src: string;
  label: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={cn("photo", className)}>
      <img
        src={src}
        srcSet={imageSources(src)}
        sizes={sizes}
        alt=""
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        width={960}
        height={476}
      />
      <figcaption>{label}</figcaption>
    </figure>
  );
}
