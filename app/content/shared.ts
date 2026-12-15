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
  draft: string;
  notFound: string;
  error: string;
  /** Footer credit before the studio name, e.g. "Designed and built by". */
  credits: string;
};
