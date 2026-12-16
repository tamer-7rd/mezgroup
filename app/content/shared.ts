import type { PageId } from "../config/pages.ts";

/** Confirmed in the client brief (REQUIREMENTS.md §7). */
export const instagram = {
  handle: "@mezgroup.az",
  url: "https://www.instagram.com/mezgroup.az/",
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

/** wa.me link with an optional prefilled, URL-encoded message (ARCHITECTURE.md, WhatsApp). */
export function whatsappHref(text?: string) {
  const base = `https://wa.me/${contacts.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export type SiteCopy = {
  navigation: Record<PageId, string>;
  menu: string;
  closeMenu: string;
  language: string;
  footer: string;
  footerCompany: string;
  footerSolutions: string;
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
