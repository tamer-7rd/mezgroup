import { imageProps, imageSources, type ResponsiveImage } from "../../lib/imageSources.ts";
import { cn } from "../../lib/cn.ts";

export function Photo({ src, mobile, sizes = "(max-width: 47.99rem) 100vw, 50vw", priority = false, className }: {
  src: ResponsiveImage;
  mobile?: ResponsiveImage;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const image = (
    <img
      {...imageProps(src)}
      sizes={mobile ? "max(100vw, calc((100svh - 4rem) * 16 / 9))" : sizes}
      alt=""
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
    />
  );
  return (
    <figure className={cn("photo", className)}>
      {mobile ? (
        <picture>
          <source
            media="(max-width: 47.99rem) and (orientation: portrait)"
            srcSet={imageSources(mobile)}
            sizes="max(100vw, calc((100svh - 4rem) * 9 / 16))"
            width={mobile.width}
            height={mobile.height}
          />
          {image}
        </picture>
      ) : image}
    </figure>
  );
}
