import { images } from "./images.ts";
import type { ResponsiveImage } from "../lib/imageSources.ts";
import type { CompanyPageId, PageId } from "../config/pages.ts";

/** Confirmed in the client brief (REQUIREMENTS.md §7). */
export const instagram = {
  handle: "@mezgroup.az",
  url: "https://www.instagram.com/mezgroup.az/",
} as const;

/** MEZ Group's tenders on the state e-procurement portal, link given by the owner on 2026-12-18. */
export const tenders = {
  url: "https://www.etender.gov.az/main/competitions?params=EventType%3D%26PageSize%3D15%26PageNumber%3D1%26EventStatus%3D2%26Keyword%3D%26buyerOrganizationName%3D%26documentNumber%3D%26publishDateFrom%3D%26publishDateTo%3D%26AwardedparticipantName%3D%26AwardedparticipantVoen%3D1406534891%26DocumentViewType%3D&tabEventType=",
} as const;

/** Public company contacts (REQUIREMENTS.md §7). */
export const contacts = {
  email: "info@mezgroup.az",
  /** The first number is the main one; WhatsApp is on it. */
  phones: [
    { tel: "+994102284900", display: "+994 10 228 49 00" },
    { tel: "+994102201242", display: "+994 10 220 12 42" },
  ],
  whatsapp: "994102284900",
  facebook: "https://www.facebook.com/profile.php?id=61561773832674",
} as const;

export const developer = { name: "22 Lab", url: "https://22-lab.com" } as const;

/**
 * Office on the Contact page map. Google places the pin by geocoding this address (no API key);
 * check the pin before publication and switch to exact coordinates ("lat,lng") if it is off.
 */
export const office = { mapQuery: "Babək prospekti 50C, Bakı, Azərbaycan" } as const;

/** Keyless Google Maps embed with a pin on the office, labels in the page language. */
export function mapEmbedSrc(locale: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&z=16&hl=${locale}&output=embed`;
}

/** Opens the same place in Google Maps (Maps URLs, search action). */
export const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`;

/** wa.me link with an optional prefilled, URL-encoded message (ARCHITECTURE.md, WhatsApp). */
export function whatsappHref(text?: string) {
  const base = `https://wa.me/${contacts.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export type SiteCopy = {
  navigation: Record<PageId, string>;
  company: CompanyCopy;
  contactPage: ContactPageCopy;
  servicesPage: ServicesPageCopy;
  portfolioPage: PortfolioPageCopy;
  productsPage: ProductsPageCopy;
  menu: string;
  closeMenu: string;
  language: string;
  footer: string;
  footerCompany: string;
  footerSolutions: string;
  footerFollow: string;
  address: string;
  notFound: string;
  error: string;
  /** Footer credit before the studio name, e.g. "Designed and built by". */
  credits: string;
};

// Display order and links to the generated image registry.
export const homeMedia = {
  // Built by pnpm videos; each poster is the first frame of its variant.
  heroVideo: {
    mobile: { video: "/videos/hero-mobile.mp4", poster: images.heroPosterMobile },
    tablet: { video: "/videos/hero-tablet.mp4", poster: images.heroPosterTablet },
    desktop: { video: "/videos/hero-desktop.mp4", poster: images.heroPosterDesktop },
  },
  // Cross-fade in SecondHero; the mobile list holds the portrait crops in the same order.
  secondHero: [images.secondHeroMeeting, images.heroBoardroom],
  secondHeroMobile: [images.secondHeroMobile, images.heroMobile],
  values: [images.valuesQuality, images.valuesReliability, images.valuesService],
  brand: images.brandWoodLeather,
} as const;

export const featuredProjects = [
  { id: "justice", image: images.projectsJustice },
  { id: "accounts", image: images.projectsAccounts },
  { id: "transport", image: images.projectsTransport },
  { id: "defense", image: images.projectsDefense },
  { id: "energy", image: images.projectsEnergy },
  { id: "diaspora", image: images.projectsDiaspora },
  { id: "medicine", image: images.projectsMedicine },
  { id: "sciences", image: images.projectsSciences },
  { id: "administration", image: images.projectsAdministration },
  { id: "appeal", image: images.projectsAppeal },
] as const;

export const productCategories = [
  { id: "officeFurniture", image: images.categoriesOfficeFurniture, productImage: images.productsOfficeFurniture },
  { id: "seating", image: images.categoriesSeating, productImage: images.productsSeating },
  { id: "cabinets", image: images.categoriesCabinets, productImage: images.productsCabinets },
  { id: "medical", image: images.categoriesMedical, productImage: images.productsMedical },
  { id: "classroom", image: images.categoriesClassroom, productImage: images.productsClassroom },
  { id: "laboratory", image: images.categoriesLaboratory, productImage: images.productsLaboratory },
  { id: "blinds", image: images.categoriesBlinds, productImage: images.productsBlinds },
  { id: "equipment", image: images.categoriesEquipment, productImage: images.productsEquipment },
] as const;

export const customerSegments = [
  { id: "b2g", images: [images.segmentsB2g1, images.segmentsB2g2, images.segmentsB2g3] },
  { id: "b2b", images: [images.segmentsB2b1, images.segmentsB2b2, images.segmentsB2b3] },
  { id: "b2c", images: [images.segmentsB2c1, images.segmentsB2c2, images.segmentsB2c3] },
] as const;

/**
 * Client materials the owner has approved. Switch a flag to true only after approval:
 * validate:content refuses to publish a page that still relies on unconfirmed material.
 */
export const confirmedContent: Record<"mediaRights" | "metrics" | "team" | "homeContent" | "aboutText" | "cultureStories" | "contactPage" | "servicesPage" | "portfolioPage" | "productsPage", boolean> = {
  mediaRights: false, // Public use of optimized media, logo and fonts
  metrics: false, // Counters, procurement period, body copy and SEO
  team: true, // names, positions and portraits (teamMembers)
  homeContent: false, // Home texts, projects and categories
  aboutText: false, // About Company overview
  cultureStories: false, // Culture texts and photos
  contactPage: false, // Contact page headings and the map pin position (office.mapQuery)
  servicesPage: false, // Services texts, workflow steps and photos (serviceSteps, serviceDirections)
  portfolioPage: false, // Portfolio intro text; its project module shows the Home projects
  productsPage: false, // Products texts and category photos; category names are shared with Home
};

// Services page, local prototype. Registry order controls display; the workflow arrows follow it.
export const serviceSteps = [
  { id: "request" },
  { id: "needs" },
  { id: "selection" },
  { id: "agreement" },
  { id: "supply" },
] as const;

// Shown like the Home segments module. IDs date from the brief; the copy follows the company's
// reference letters (2026-12-18): tenders, office furniture and seating, supplies and equipment.
export const serviceDirections = [
  { id: "tenders", link: "portfolio", images: [images.servicesLargeRoom, images.servicesClassroom, images.servicesMedical] },
  { id: "chairs", link: "products", images: [images.servicesSeating, images.servicesOfficeFurniture, images.servicesCabinets] },
  { id: "accessories", link: "products", images: [images.servicesBlinds, images.servicesEquipment, images.servicesLaboratory] },
] as const satisfies readonly { id: string; link: PageId; images: readonly ResponsiveImage[] }[];

// About Company, local prototype. The blocks split the company overview text (reference letters):
// main supply lines, the stages of supply with the Baku warehouse, and the customer groups.
export const aboutMedia = { cover: images.heroBoardroom } as const;
export const aboutDirections = [
  { id: "officeFurniture" },
  { id: "durableGoods" },
  { id: "institutions" },
  { id: "equipment" },
] as const;
export const supplySteps = [
  { id: "purchasing" },
  { id: "transport" },
  { id: "warehousing" },
  { id: "assembly" },
  { id: "delivery" },
  { id: "installation" },
] as const;
export const aboutClients = [
  { id: "ministries" },
  { id: "accounts" },
  { id: "appealCourt" },
  { id: "medicalUniversity" },
  { id: "academy" },
  { id: "districts" },
  { id: "hospitals" },
  { id: "vocational" },
] as const;

export type AboutDirectionId = (typeof aboutDirections)[number]["id"];
export type SupplyStepId = (typeof supplySteps)[number]["id"];
export type AboutClientId = (typeof aboutClients)[number]["id"];

export type ServiceStepId = (typeof serviceSteps)[number]["id"];
export type ServiceDirectionId = (typeof serviceDirections)[number]["id"];

// Business facts are independent of the number of cards rendered on a page.
export const companyFacts = {
  foundedYear: 2023,
  procurementContracts: 70,
  publicClients: 10,
  supplyDirections: 8,
  procurementPeriod: { from: 2024, to: 2026 },
} as const;

export const procurementYears = `${companyFacts.procurementPeriod.from}–${companyFacts.procurementPeriod.to}`;

export const companyMetrics = [
  { id: "founded", value: companyFacts.foundedYear, suffix: "" },
  { id: "contracts", value: companyFacts.procurementContracts, suffix: "+" },
  { id: "clients", value: companyFacts.publicClients, suffix: "+" },
  { id: "directions", value: companyFacts.supplyDirections, suffix: "" },
] as const;

export type ProjectId = (typeof featuredProjects)[number]["id"];
export type CategoryId = (typeof productCategories)[number]["id"];
export type SegmentId = (typeof customerSegments)[number]["id"];
export type MetricId = (typeof companyMetrics)[number]["id"];

// `onHome` picks who also appears in the Home Team section (registry order).
export const teamMembers = [
  { id: "member01", level: 1, order: 1, photo: images.teamZaur, onHome: true },
  { id: "member02", level: 2, order: 1, photo: images.teamNizami, onHome: true },
  { id: "member03", level: 2, order: 2, photo: images.teamXeqani, onHome: true },
  { id: "member04", level: 3, order: 1, photo: images.teamRenat, onHome: true },
  { id: "member05", level: 3, order: 2, photo: images.teamSevinc, onHome: false },
] as const;

// A story with several images cross-fades through them; the first carries the story's alt text.
export const cultureStories = [
  {
    id: "spaces", ratio: "3 / 4",
    images: [
      images.cultureSpaces, images.cultureSpacesLounge, images.cultureSpacesExecutive,
      images.cultureSpacesLivingRoom, images.cultureSpacesReception, images.cultureSpacesHearingHall,
    ],
  },
  { id: "detail", images: [images.cultureDetail], ratio: "1 / 1" },
  { id: "conversation", images: [images.cultureConversation], ratio: "3 / 4" },
  { id: "team", images: [images.cultureTeam], ratio: "1 / 1" },
] as const;

export type MemberId = (typeof teamMembers)[number]["id"];
export type StoryId = (typeof cultureStories)[number]["id"];
export type MemberCopy = { name: string; position: string; alt: string };
export type StoryCopy = { title: string; description: string; alt: string };

export type CompanyCopy = {
  label: string;
  pages: Record<CompanyPageId, { title: string; description: string }>;
  about: AboutCopy;
  members: Record<MemberId, MemberCopy>;
  eyebrow: string;
  stories: Record<StoryId, StoryCopy>;
};

/** About Company: lead under the H1, then supply lines, stages of supply and customer groups. */
export type AboutCopy = {
  lead: string;
  directionsTitle: string;
  directions: Record<AboutDirectionId, { title: string; text: string }>;
  /** Link under the supply lines to the Products page. */
  directionsAction: string;
  supplyTitle: string;
  supplyText: string;
  steps: Record<SupplyStepId, string>;
  warehouse: { title: string; text: string };
  clientsTitle: string;
  clientsText: string;
  clients: Record<AboutClientId, string>;
  /** Link under the customers to the Portfolio page. */
  clientsAction: string;
};

export type ContactPageCopy = {
  description: string;
  reachTitle: string;
  officeTitle: string;
  directions: string;
  /** Accessible name of the map iframe. */
  mapTitle: string;
  whatsappMessage: (pageUrl: string) => string;
};

export type ServicesPageCopy = {
  description: string;
  lead: string;
  workflowTitle: string;
  steps: Record<ServiceStepId, { title: string; text: string }>;
  directionsTitle: string;
  directionsText: string;
  directions: Record<ServiceDirectionId, { eyebrow: string; title: string; text: string; action: string }>;
  whatsappMessage: (pageUrl: string) => string;
};

export type PortfolioPageCopy = {
  description: string;
  overview: readonly string[];
  /** Button under the projects to the company's tenders on etender.gov.az. */
  tendersAction: string;
};

/** Products page: categories only (REQUIREMENTS.md FR-05); individual models are shown on Instagram. */
export type ProductsPageCopy = {
  description: string;
  lead: string;
  usesTitle: string;
  categories: Record<CategoryId, { eyebrow: string; text: string; uses: readonly string[] }>;
  instagram: { title: string; text: string; action: string };
  whatsappMessage: (pageUrl: string) => string;
};
