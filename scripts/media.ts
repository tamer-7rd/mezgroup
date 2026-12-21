import { images } from "../app/content/images.ts";
import { homeMedia } from "../app/content/shared.ts";

// Only optimized derivatives, plus the bundled font licence and font subsets.
export const media = new Set([
  ...Object.values(images).flatMap(({ path, widths }) => widths.map((width) => `${path}-${width}.webp`)),
  ...Object.values(homeMedia.heroVideo).map(({ video }) => video),
  ...["latin", "latin-ext", "cyrillic"].map((subset) => `/fonts/montserrat/montserrat-${subset}-wght-normal.woff2`),
  "/fonts/montserrat/OFL.txt",
]);
