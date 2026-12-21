import { rename } from "node:fs/promises";
import { join } from "node:path";
import type { Config } from "@react-router/dev/config";
import { locales } from "./app/config/locales.ts";
import { pages, pagePath } from "./app/config/pages.ts";
import { release } from "./app/config/site.ts";

export default {
  ssr: false,
  routeDiscovery: { mode: "initial" },
  prerender() {
    return [...locales.flatMap((locale) => pages.map((page) => pagePath(locale, page))), "/404"];
  },
  async buildEnd({ reactRouterConfig }) {
    if (!release) console.warn("Local drafts only: noindex, no public origin or sitemap.");
    // Static hosts look for a top-level error document.
    const client = join(reactRouterConfig.buildDirectory, "client");
    await rename(join(client, "404/index.html"), join(client, "404.html"));
  },
} satisfies Config;
