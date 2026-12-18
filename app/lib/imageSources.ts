export type ResponsiveImage = {
  path: string;
  width: number;
  height: number;
  widths: readonly number[];
};

export function imageSources({ path, widths }: ResponsiveImage) {
  return widths.map((width) => `${path}-${width}.webp ${width}w`).join(", ");
}

export function imageProps(image: ResponsiveImage) {
  const { path, width, height } = image;
  return { src: `${path}-${width}.webp`, srcSet: imageSources(image), width, height };
}
