import { statSync } from "node:fs";
import { locales } from "../app/config/locales.ts";
import { companyPages, pages, type PageId } from "../app/config/pages.ts";
import { homeCopy } from "../app/content/home.ts";
import { content } from "../app/content/index.ts";
import {
  teamMembers, cultureStories, customerSegments, featuredProjects, homeImages, placeholderMetrics, productCategories,
  serviceDirections, serviceSteps, type MemberCopy, confirmedContent,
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

const ids = new Set(pages.map((page) => page.id));
const segments = new Set(pages.map((page) => page.segment));
if (ids.size !== pages.length || segments.size !== pages.length) {
  throw new Error("Duplicate page ID or URL segment");
}

for (const locale of locales) {
  const home = homeCopy[locale];
  validateIds(`${locale}.projects`, featuredProjects, home.projects.examples);
  validateIds(`${locale}.categories`, productCategories, home.categories.items);
  validateIds(`${locale}.segments`, customerSegments, home.segments.items);
  validateIds(`${locale}.statistics`, placeholderMetrics, home.statistics.items);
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
  const required = [
    company.label, company.overviewNote, company.teamNote, company.illustration, company.eyebrow,
    ...companyPages.map(({ id }) => [company.pages[id].title, company.pages[id].description]),
    // A real portrait needs localized alt text; empty slots show the LogoMark instead.
    ...teamMembers.map(({ id, photo }) => {
      const member: MemberCopy = company.members[id];
      return photo === null ? [member.name, member.position] : [member.name, member.position, member.alt];
    }),
    ...cultureStories.map(({ id }) => {
      const story = company.stories[id];
      return [story.title, story.description, story.alt];
    }),
    company.overview, company.members,
  ];
  if (!company.overview.length || strings(required).some((entry) => typeof entry !== "string" || !entry.trim())) {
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
  if (photo !== null) validateImage(photo);
}

function validateImage(path: string) {
  const file = path?.startsWith("/") && !path.includes("..")
    ? statSync(`public${path}`, { throwIfNoEntry: false })
    : undefined;
  if (!file?.isFile() || !file.size) {
    throw new Error(`Missing or invalid local image: ${path}`);
  }
}

for (const story of cultureStories) {
  if (!/^([1-9]\d*) \/ ([1-9]\d*)$/.test(story.ratio)) throw new Error(`Invalid image ratio: ${story.id}`);
}

const images = new Set([...Object.values(homeImages), ...cultureStories.map((story) => story.image)]);
for (const image of images) {
  for (const source of imageSources(image).split(", ")) {
    const [path] = source.split(" ");
    validateImage(path ?? "");
  }
}

// Release gate: a published page may only use material the owner has confirmed.
type Material = keyof typeof confirmedContent;
const pageMaterials: Record<PageId, readonly Material[] | "no content yet"> = {
  home: ["homeContent", "metrics", "team"],
  about: ["aboutText", "metrics"],
  team: ["team"],
  culture: ["cultureStories"],
  // Category names, photos and the closing WhatsApp CTA reuse the Home material.
  products: ["productsPage", "homeContent"],
  // The closing WhatsApp CTA reuses the Home texts.
  services: ["servicesPage", "homeContent"],
  // The project module shows the Home sample projects.
  portfolio: ["portfolioPage", "homeContent"],
  // The closing WhatsApp CTA reuses the Home texts.
  contact: ["contactPage", "homeContent"],
};
const blocked = pages.filter((page) => page.published).flatMap((page) => {
  const needs = pageMaterials[page.id];
  if (needs === "no content yet") return [`${page.id}: ${needs}`];
  const missing: string[] = needs.filter((material) => !confirmedContent[material]);
  if (needs.includes("team") && teamMembers.some((member) => member.photo === null)) missing.push("team portraits");
  return missing.length ? [`${page.id}: unconfirmed ${missing.join(", ")}`] : [];
});
if (blocked.length) throw new Error(`Published pages use placeholder content:\n${blocked.join("\n")}`);

const published = pages.filter((page) => page.published).length;
console.log(`Validated ${published} published and ${pages.length - published} draft pages in ${locales.length} languages and local media.`);
