export function imageSources(src: string) {
  return `${src.replace(".webp", "-small.webp")} 480w, ${src} 960w`;
}
