import { useOutletContext } from "react-router";
import type { Locale } from "../config/locales.ts";
import type { Page } from "../config/pages.ts";

export function usePage() {
  return useOutletContext<{ locale: Locale; page: Page }>();
}
