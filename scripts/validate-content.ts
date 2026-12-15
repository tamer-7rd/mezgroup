import { statSync } from "node:fs";
import { locales } from "../app/config/locales.ts";
import { pages } from "../app/config/pages.ts";
import { homeCopy, homeImages, imageSources } from "../app/content/home.ts";
import { content } from "../app/content/index.ts";

function strings(value: unknown): unknown[] {
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [value];
}

const ids = new Set(pages.map((page) => page.id));
const segments = new Set(pages.map((page) => page.segment));
if (ids.size !== pages.length || segments.size !== pages.length) {
  throw new Error("Duplicate page ID or URL segment");
}

for (const locale of locales) {
  const home = homeCopy[locale];
  for (const [key, value] of Object.entries(home)) {
    const text = typeof value === "function" ? value("https://example.invalid/" + locale) : value;
    if (strings(text).some((entry) => typeof entry !== "string" || !entry.trim())) {
      throw new Error(`${locale}: empty Home field ${key}`);
    }
  }

  const { navigation, ...labels } = content[locale];
  if (Object.keys(navigation).length !== ids.size) {
    throw new Error(`${locale}: unexpected navigation keys`);
  }
  for (const id of ids) {
    if (!navigation[id]?.trim()) throw new Error(`${locale}: missing page label for ${id}`);
  }
  for (const [key, value] of Object.entries(labels)) {
    if (!value.trim()) throw new Error(`${locale}: empty ${key}`);
  }
}

for (const image of Object.values(homeImages)) {
  for (const source of imageSources(image).split(", ")) {
    const [path] = source.split(" ");
    if (!path || !statSync(`public${path}`, { throwIfNoEntry: false })?.size) {
      throw new Error(`Missing or empty Home image: ${path}`);
    }
  }
}

console.log(`Validated ${pages.length} draft pages in ${locales.length} languages and Home media.`);
