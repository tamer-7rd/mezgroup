import type { Locale } from "../config/locales.ts";
import { az } from "./az.ts";
import { en } from "./en.ts";
import { ru } from "./ru.ts";
import { homeCopy } from "./home.ts";
import {
  cultureStories, teamMembers, type MemberCopy, type MemberId,
  customerSegments, featuredProjects, homeImages, instagram,
  placeholderMetrics, productCategories, serviceDirections, serviceSteps, type SiteCopy,
} from "./shared.ts";

export const content = { az, ru, en } satisfies Record<Locale, SiteCopy>;

export function getHomeContent(locale: Locale) {
  const copy = homeCopy[locale];
  return {
    ...copy,
    images: homeImages,
    instagram,
    statistics: getStatisticsContent(locale),
    team: { ...copy.team, members: getHomeTeam(locale) },
    segments: {
      ...copy.segments,
      items: customerSegments.map((segment) => ({ ...segment, ...copy.segments.items[segment.id] })),
    },
    projects: { ...copy.projects, examples: getProjectExamples(locale) },
    categories: {
      ...copy.categories,
      items: productCategories.map((category) => ({ ...category, name: copy.categories.items[category.id] })),
    },
  };
}

export type HomeContent = ReturnType<typeof getHomeContent>;

/** Sample projects in registry order, shared by Home and Portfolio. */
function getProjectExamples(locale: Locale) {
  const { examples } = homeCopy[locale].projects;
  return featuredProjects.map((project) => ({ ...project, title: examples[project.id] }));
}

export function getStatisticsContent(locale: Locale) {
  const { title, items, pending } = homeCopy[locale].statistics;
  return {
    title, pending,
    items: placeholderMetrics.map((metric) => ({ ...metric, label: items[metric.id] })),
  };
}

export type StatisticsContent = ReturnType<typeof getStatisticsContent>;

export function getTeamLevels(locale: Locale) {
  const { members } = content[locale].company;
  const levels = new Map<number, TeamMember[]>();
  for (const member of teamMembers) {
    const group = levels.get(member.level) ?? [];
    group.push({ ...member, ...members[member.id] });
    levels.set(member.level, group);
  }
  return Array.from(levels, ([level, items]) => ({
    level, items: items.sort((a, b) => a.order - b.order),
  })).sort((a, b) => a.level - b.level);
}

type TeamMember = MemberCopy & {
  id: MemberId;
  level: number;
  order: number;
  photo: string | null;
  onHome: boolean;
};

/** Members shown on Home, in registry order; the same data as Our Team. */
export function getHomeTeam(locale: Locale): TeamMember[] {
  const { members } = content[locale].company;
  return teamMembers.filter((member) => member.onHome).map((member) => ({ ...member, ...members[member.id] }));
}

export function getCultureStories(locale: Locale) {
  const { stories, eyebrow, illustration } = content[locale].company;
  return cultureStories.map((story) => ({
    ...story, ...stories[story.id], eyebrow, illustration,
  }));
}

/** Contact page: confirmed contacts, office map and the WhatsApp CTA shared with Home. */
export function getContactContent(locale: Locale) {
  const site = content[locale];
  return {
    ...site.contactPage,
    title: site.navigation.contact,
    address: site.address,
    follow: site.footerFollow,
    cta: homeCopy[locale].contact,
  };
}

export type ContactContent = ReturnType<typeof getContactContent>;

/**
 * Services page: workflow steps and directions in registry order. The directions module,
 * its photo captions and the closing WhatsApp CTA share their labels with Home.
 */
export function getServicesContent(locale: Locale) {
  const site = content[locale];
  const home = homeCopy[locale];
  const { steps, directions, ...copy } = site.servicesPage;
  return {
    ...copy,
    title: site.navigation.services,
    steps: serviceSteps.map((step) => ({ ...step, ...steps[step.id] })),
    directions: serviceDirections.map((direction) => ({ ...direction, ...directions[direction.id] })),
    illustration: home.illustration,
    slideLabel: home.slideLabel,
    cta: home.contact,
  };
}

export type ServicesContent = ReturnType<typeof getServicesContent>;

/** Portfolio page: intro text, then the Home project module without its link to Portfolio. */
export function getPortfolioContent(locale: Locale) {
  const site = content[locale];
  const home = homeCopy[locale];
  const { title, text, location, note, previous, next } = home.projects;
  return {
    ...site.portfolioPage,
    title: site.navigation.portfolio,
    illustration: home.illustration,
    projects: { title, text, location, note, previous, next, examples: getProjectExamples(locale) },
  };
}

export type PortfolioContent = ReturnType<typeof getPortfolioContent>;

/**
 * Products page: categories in registry order with their Home names and photos,
 * then the Instagram block (models live there, FR-05) and the closing WhatsApp CTA shared with Home.
 */
export function getProductsContent(locale: Locale) {
  const site = content[locale];
  const home = homeCopy[locale];
  const { categories, ...copy } = site.productsPage;
  return {
    ...copy,
    title: site.navigation.products,
    categories: productCategories.map((category) => ({
      ...category, ...categories[category.id], name: home.categories.items[category.id],
    })),
    instagramAccount: instagram,
    illustration: home.illustration,
    cta: home.contact,
  };
}

export type ProductsContent = ReturnType<typeof getProductsContent>;
