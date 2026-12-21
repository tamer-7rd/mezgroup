import { lstatSync, readdirSync } from "node:fs";
import { locales } from "../app/config/locales.ts";
import { release } from "../app/config/site.ts";
import { media } from "./media.ts";
import { companyPages, registry as pages, type PageId } from "../app/config/pages.ts";
import { homeCopy } from "../app/content/home.ts";
import { images } from "../app/content/images.ts";
import { content } from "../app/content/index.ts";
import {
  companyFacts, teamMembers, cultureStories, customerSegments, featuredProjects, companyMetrics, productCategories,
  serviceDirections, serviceSteps, confirmedContent, aboutDirections, supplySteps, aboutClients,
} from "../app/content/shared.ts";
import { imageSources } from "../app/lib/imageSources.ts";

function strings(value: unknown): unknown[] {
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [value];
}

function validateIds(name: string, entries: readonly { id: string }[], translations: object) {
  const ids = new Set(entries.map((entry) => entry.id.trim()));
  if (!ids.size || ids.size !== entries.length || ids.has("")) {
    throw new Error(`${name}: empty or duplicate ID in shared data`);
  }
  const keys = Object.keys(translations);
  if (keys.length !== ids.size || keys.some((key) => !ids.has(key))) {
    throw new Error(`${name}: translation IDs do not match shared data`);
  }
}

if (pages.some((page) => page.id === "home" ? page.segment !== "" : !/^[a-z0-9-]+$/.test(page.segment))) {
  throw new Error("Invalid page segment");
}
const ids = new Set(pages.map((page) => page.id));
const segments = new Set(pages.map((page) => page.segment));
if (ids.size !== pages.length || segments.size !== pages.length) {
  throw new Error("Duplicate page ID or URL segment");
}

const { foundedYear, procurementPeriod: { from, to } } = companyFacts;
if (companyMetrics.some(({ value }) => !Number.isSafeInteger(value) || value <= 0)) {
  throw new Error("Company metrics must be positive integers");
}
if (![foundedYear, from, to].every((year) => Number.isInteger(year) && year >= 1000 && year <= 9999)
    || from < foundedYear || to < from) {
  throw new Error("Invalid founding year or procurement period");
}

if (release && !pages.some((page) => page.published)) throw new Error("No published pages");
if (release && !pages.some((page) => page.published && page.id === "home")) throw new Error("Release requires published Home");

// Release gate: a published page may only use material the owner has confirmed.
type Material = keyof typeof confirmedContent;
const pageMaterials: Record<PageId, readonly Material[]> = {
  home: ["homeContent", "metrics", "team"],
  about: ["aboutText", "metrics", "homeContent"],
  team: ["team"],
  culture: ["cultureStories"],
  // Category names and the closing WhatsApp CTA reuse the Home material.
  products: ["productsPage", "homeContent"],
  // The closing WhatsApp CTA reuses the Home texts.
  services: ["metrics", "servicesPage", "homeContent"],
  // The project module shows the Home projects.
  portfolio: ["metrics", "portfolioPage", "homeContent"],
  // The closing WhatsApp CTA reuses the Home texts.
  contact: ["contactPage", "homeContent"],
};
const blocked = pages.filter((page) => page.published).flatMap((page) => {
  const needs = pageMaterials[page.id];
  const missing = [...needs, "mediaRights" as const].filter((material) => confirmedContent[material] !== true);
  return missing.length ? [`${page.id}: unconfirmed ${missing.join(", ")}`] : [];
});
if (blocked.length) throw new Error(`Published pages use unconfirmed materials:\n${blocked.join("\n")}`);

if (release && pages.some((page) => !page.published)) {
  throw new Error("Partial release blocked: shared JS dictionaries and media still include drafts");
}

// Missing keys disappear from Object.entries. Check the shape across locales too.
function checkKeys(reference: unknown, value: unknown, path: string) {
  if (typeof reference !== typeof value) throw new Error(`Missing translation: ${path}`);
  if (!reference || typeof reference !== "object" || Array.isArray(reference)) return;
  for (const [key, child] of Object.entries(reference)) {
    checkKeys(child, value && typeof value === "object" ? Reflect.get(value, key) : undefined, `${path}.${key}`);
  }
}

for (const locale of locales) {
  for (const source of locales) {
    checkKeys(content[source], content[locale], locale);
    checkKeys(homeCopy[source], homeCopy[locale], locale);
  }
  const home = homeCopy[locale];
  validateIds(`${locale}.projects`, featuredProjects, home.projects.examples);
  validateIds(`${locale}.categories`, productCategories, home.categories.items);
  validateIds(`${locale}.segments`, customerSegments, home.segments.items);
  validateIds(`${locale}.statistics`, companyMetrics, home.statistics.items);
  for (const [key, value] of Object.entries(home)) {
    const text = typeof value === "function" ? value("https://example.invalid/" + locale) : value;
    if (strings(text).some((entry) => typeof entry !== "string" || !entry.trim())) {
      throw new Error(`${locale}: empty Home field ${key}`);
    }
  }

  const { navigation, company, contactPage, servicesPage, portfolioPage, productsPage, ...labels } = content[locale];
  for (const [key, value] of Object.entries(contactPage)) {
    const text = typeof value === "function" ? value("https://example.invalid/" + locale) : value;
    if (typeof text !== "string" || !text.trim()) throw new Error(`${locale}: empty Contact field ${key}`);
  }
  validateIds(`${locale}.services.steps`, serviceSteps, servicesPage.steps);
  validateIds(`${locale}.services.directions`, serviceDirections, servicesPage.directions);
  for (const [key, value] of Object.entries(servicesPage)) {
    const text = typeof value === "function" ? value("https://example.invalid/" + locale) : value;
    if (strings(text).some((entry) => typeof entry !== "string" || !entry.trim())) {
      throw new Error(`${locale}: empty Services field ${key}`);
    }
  }
  if (!portfolioPage.overview.length || strings(portfolioPage).some((entry) => typeof entry !== "string" || !entry.trim())) {
    throw new Error(`${locale}: missing or empty Portfolio field`);
  }
  validateIds(`${locale}.productsPage.categories`, productCategories, productsPage.categories);
  for (const [key, value] of Object.entries(productsPage)) {
    const text = typeof value === "function" ? value("https://example.invalid/" + locale) : value;
    if (strings(text).some((entry) => typeof entry !== "string" || !entry.trim())) {
      throw new Error(`${locale}: empty Products field ${key}`);
    }
  }
  if (Object.values(productsPage.categories).some((category) => !category.uses.length)) {
    throw new Error(`${locale}: Products category without uses`);
  }
  validateIds(`${locale}.company.pages`, companyPages, company.pages);
  validateIds(`${locale}.members`, teamMembers, company.members);
  validateIds(`${locale}.stories`, cultureStories, company.stories);
  validateIds(`${locale}.about.directions`, aboutDirections, company.about.directions);
  validateIds(`${locale}.about.steps`, supplySteps, company.about.steps);
  validateIds(`${locale}.about.clients`, aboutClients, company.about.clients);
  const required = [
    company.label, company.eyebrow,
    ...companyPages.map(({ id }) => [company.pages[id].title, company.pages[id].description]),
    ...teamMembers.map(({ id }) => {
      const { name, position, alt } = company.members[id];
      if (alt !== `${name} — ${position}`) throw new Error(`${locale}: incorrect portrait alt for ${id}`);
      return [name, position, alt];
    }),
    ...cultureStories.map(({ id }) => {
      const story = company.stories[id];
      return [story.title, story.description, story.alt];
    }),
    company.about, company.members,
  ];
  if (strings(required).some((entry) => typeof entry !== "string" || !entry.trim())) {
    throw new Error(`${locale}: missing or empty company field`);
  }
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

const positions = new Set<string>();
for (const { level, order, photo } of teamMembers) {
  const slot = `${level}/${order}`;
  if (![level, order].every((n) => Number.isInteger(n) && n > 0) || positions.has(slot)) {
    throw new Error(`Invalid or duplicate team position: ${slot}`);
  }
  positions.add(slot);
  if (!photo || photo.width * 5 !== photo.height * 4) throw new Error(`Invalid portrait: ${slot}`);
}

function validateMedia(path: string) {
  const file = path?.startsWith("/") && !path.includes("..")
    ? lstatSync(`public${path}`, { throwIfNoEntry: false })
    : undefined;
  if (!file?.isFile() || !file.size) {
    throw new Error(`Missing or invalid local media: ${path}`);
  }
}

for (const story of cultureStories) {
  if (!/^([1-9]\d*) \/ ([1-9]\d*)$/.test(story.ratio)) throw new Error(`Invalid image ratio: ${story.id}`);
}

for (const image of Object.values(images)) {
  if (!image.widths.length || image.widths.at(-1) !== image.width || image.height <= 0) {
    throw new Error(`Invalid responsive image: ${image.path}`);
  }
  for (const source of imageSources(image).split(", ")) {
    const [path] = source.split(" ");
    validateMedia(path ?? "");
  }
}
for (const path of media) validateMedia(path);
if (release) {
  if (!lstatSync("public").isDirectory()) throw new Error("Expected a local public directory");
  for (const entry of readdirSync("public", { recursive: true, withFileTypes: true })) {
    const path = (entry.parentPath + "/" + entry.name).slice("public".length);
    if (entry.isSymbolicLink() || (!entry.isDirectory() && !media.has(path))) {
      throw new Error("Unregistered file or symlink in public/");
    }
  }
}

const published = pages.filter((page) => page.published).length;
console.log(`Validated ${published} published and ${pages.length - published} draft pages in ${locales.length} languages and local media.`);
