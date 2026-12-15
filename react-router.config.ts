import { rename } from "node:fs/promises";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { locales } from "./app/config/locales.ts";
import { pages, pagePath } from "./app/config/pages.ts";
import { siteUrl } from "./app/config/site.ts";

export default {
  ssr: false,
  routeDiscovery: { mode: "initial" },
  prerender() {
    return [...locales.flatMap((locale) => pages.map((page) => pagePath(locale, page))), "/404"];
  },
  async buildEnd({ reactRouterConfig }) {
    if (!siteUrl) console.warn("SITE_URL is unset. Built local drafts only.");
    // Static hosts look for a top-level error document.
    const client = join(reactRouterConfig.buildDirectory, "client");
    await rename(join(client, "404/index.html"), join(client, "404.html"));
  },
} satisfies Config;
