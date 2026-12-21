import { writeFileSync } from "node:fs";
import { locales } from "../app/config/locales.ts";
import { pages, pagePath } from "../app/config/pages.ts";
import { siteUrl } from "../app/config/site.ts";

if (!siteUrl) throw new Error("Sitemap requires release mode");
const urls = locales.flatMap((lang) => pages.map((page) => siteUrl + pagePath(lang, page)));
if (!urls.length || new Set(urls).size !== urls.length || urls.some((url) => /[<>&"']/.test(url))) {
  throw new Error("Empty, duplicate or unsafe sitemap URLs");
}

writeFileSync("build/client/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`);
writeFileSync("build/client/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
