import type { Locale } from "../config/locales.ts";
import { az } from "./az.ts";
import { en } from "./en.ts";
import { ru } from "./ru.ts";
import { homeCopy } from "./home.ts";
import {
  customerSegments, featuredProjects, homeImages, instagram,
  placeholderMetrics, productCategories, type SiteCopy,
} from "./shared.ts";

export const content = { az, ru, en } satisfies Record<Locale, SiteCopy>;

export function getHomeContent(locale: Locale) {
  const copy = homeCopy[locale];
  return {
    ...copy,
    images: homeImages,
    instagram,
    statistics: {
      ...copy.statistics,
      items: placeholderMetrics.map((metric) => ({ ...metric, label: copy.statistics.items[metric.id] })),
    },
    segments: {
      ...copy.segments,
      items: customerSegments.map((segment) => ({ ...segment, ...copy.segments.items[segment.id] })),
    },
    projects: {
      ...copy.projects,
      examples: featuredProjects.map((project) => ({ ...project, title: copy.projects.examples[project.id] })),
    },
    categories: {
      ...copy.categories,
      items: productCategories.map((category) => ({ ...category, name: copy.categories.items[category.id] })),
    },
  };
}

export type HomeContent = ReturnType<typeof getHomeContent>;
