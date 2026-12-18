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

/** Public company contacts, confirmed by the owner on 2026-12-15. */
export const contacts = {
  email: "info@mezgroup.az",
  phone: "+994502410363",
  phoneDisplay: "+994 50 241 03 63",
  whatsapp: "994502410363",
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
  draft: string;
  notFound: string;
  error: string;
  /** Footer credit before the studio name, e.g. "Designed and built by". */
  credits: string;
};

// Temporary Home illustrations and sample data. Registry order controls display.
export const homeImages = {
  auditorium: "/images/home/auditorium.webp",
  chair: "/images/home/chair.webp",
  meeting: "/images/home/meeting.webp",
  materials: "/images/home/materials.webp",
} as const;

export const featuredProjects = [
  { id: "auditorium", image: homeImages.auditorium },
  { id: "meetingRoom", image: homeImages.meeting },
  { id: "workspace", image: homeImages.chair },
] as const;

export const productCategories = [
  { id: "office", image: homeImages.meeting },
  { id: "executive", image: homeImages.chair },
  { id: "ergonomic", image: homeImages.auditorium },
  { id: "accessories", image: homeImages.materials },
] as const;

export const customerSegments = [
  { id: "b2g", images: [homeImages.auditorium, homeImages.meeting, homeImages.materials] },
  { id: "b2b", images: [homeImages.meeting, homeImages.chair, homeImages.auditorium] },
  { id: "b2c", images: [homeImages.chair, homeImages.materials, homeImages.meeting] },
] as const;

/**
 * Client materials the owner has approved. Switch a flag to true only after approval:
 * validate:content refuses to publish a page that still relies on unconfirmed material.
 */
export const confirmedContent: Record<"metrics" | "team" | "homeContent" | "aboutText" | "cultureStories" | "contactPage" | "servicesPage" | "portfolioPage" | "productsPage", boolean> = {
  metrics: false, // Statistics figures (placeholderMetrics)
  team: false, // names, positions and portraits (teamMembers)
  homeContent: false, // Home texts, sample projects, categories and temporary illustrations
  aboutText: false, // About Company overview; remove overviewNote when confirmed
  cultureStories: false, // Culture texts and photos
  contactPage: false, // Contact page headings and the map pin position (office.mapQuery)
  servicesPage: false, // Services texts, workflow steps and photos (serviceSteps, serviceDirections)
  portfolioPage: false, // Portfolio intro text; its project module shows the Home sample projects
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

// Directions confirmed in the client brief, shown like the Home segments module.
// Temporary Home illustrations until the client sends service photos; `link` is the page the button opens.
// Each block starts with a different photo and uses a different set than the Home segment
// in the same position, so the module does not read as a copy of Home.
export const serviceDirections = [
  { id: "tenders", link: "portfolio", images: [homeImages.meeting, homeImages.auditorium, homeImages.chair] },
  { id: "chairs", link: "products", images: [homeImages.chair, homeImages.auditorium, homeImages.materials] },
  { id: "accessories", link: "products", images: [homeImages.materials, homeImages.meeting, homeImages.auditorium] },
] as const satisfies readonly { id: string; link: PageId; images: readonly string[] }[];

export type ServiceStepId = (typeof serviceSteps)[number]["id"];
export type ServiceDirectionId = (typeof serviceDirections)[number]["id"];

// Invented for the local count-up demo. Replace before publication.
export const placeholderMetrics = [
  { id: "years", value: 12 },
  { id: "projects", value: 350 },
  { id: "clients", value: 120 },
  { id: "products", value: 1500 },
] as const;

export type ProjectId = (typeof featuredProjects)[number]["id"];
export type CategoryId = (typeof productCategories)[number]["id"];
export type SegmentId = (typeof customerSegments)[number]["id"];
export type MetricId = (typeof placeholderMetrics)[number]["id"];

// Local prototype only. Replace the empty portraits and sample structure together.
// `onHome` picks who also appears in the Home Team section (registry order).
export const teamMembers = [
  { id: "member01", level: 1, order: 1, photo: null, onHome: true },
  { id: "member02", level: 2, order: 1, photo: null, onHome: true },
  { id: "member03", level: 2, order: 2, photo: null, onHome: true },
  { id: "member04", level: 3, order: 1, photo: null, onHome: true },
  { id: "member05", level: 3, order: 2, photo: null, onHome: false },
  { id: "member06", level: 3, order: 3, photo: null, onHome: false },
] as const;

export const cultureStories = [
  { id: "spaces", image: homeImages.auditorium, ratio: "3 / 4" },
  { id: "detail", image: homeImages.materials, ratio: "1 / 1" },
  { id: "conversation", image: homeImages.meeting, ratio: "3 / 4" },
  { id: "comfort", image: homeImages.chair, ratio: "3 / 4" },
] as const;

export type MemberId = (typeof teamMembers)[number]["id"];
export type StoryId = (typeof cultureStories)[number]["id"];
export type MemberCopy = { name: string; position: string; alt?: string };
export type StoryCopy = { title: string; description: string; alt: string };

export type CompanyCopy = {
  label: string;
  pages: Record<CompanyPageId, { title: string; description: string }>;
  overview: readonly string[];
  /** Visible marker: the overview is a draft until the client sends the final text. */
  overviewNote: string;
  teamNote: string;
  members: Record<MemberId, MemberCopy>;
  eyebrow: string;
  illustration: string;
  stories: Record<StoryId, StoryCopy>;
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
  /** Visible marker: texts and photos are a draft until the client confirms them. */
  note: string;
  workflowTitle: string;
  steps: Record<ServiceStepId, { title: string; text: string }>;
  /** Accessible name of the direction tags under the intro. */
  navLabel: string;
  directionsTitle: string;
  directionsText: string;
  directions: Record<ServiceDirectionId, { eyebrow: string; title: string; text: string; action: string }>;
  whatsappMessage: (pageUrl: string) => string;
};

export type PortfolioPageCopy = {
  description: string;
  overview: readonly string[];
  /** Visible marker: the text and sample projects are a draft until the client confirms them. */
  note: string;
  /** Button under the projects to the company's tenders on etender.gov.az. */
  tendersAction: string;
};

/** Products page: categories only (REQUIREMENTS.md FR-05); individual models are shown on Instagram. */
export type ProductsPageCopy = {
  description: string;
  lead: string;
  /** Visible marker: texts and photos are a draft until the client confirms them. */
  note: string;
  /** Accessible name of the in-page category links. */
  navLabel: string;
  usesTitle: string;
  categories: Record<CategoryId, { eyebrow: string; text: string; uses: readonly string[] }>;
  instagram: { title: string; text: string; action: string };
  whatsappMessage: (pageUrl: string) => string;
};
