import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { defaultLocale, locales } from "../app/config/locales.ts";
import { pages, pagePath } from "../app/config/pages.ts";
import { release, siteUrl } from "../app/config/site.ts";
import { pageMetadata, socialImages } from "../app/content/seo.ts";
import { imageProps } from "../app/lib/imageSources.ts";
import { media } from "./media.ts";
import "./validate-content.ts";

function check(ok: unknown, message: string): asserts ok {
  if (!ok) throw new Error(message);
}

const root = "build/client";
const files = new Set<string>();
for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory()) continue;
  const file = join(entry.parentPath, entry.name);
  check(entry.isFile() && statSync(file).size, "Unexpected symlink or empty output file");
  files.add("/" + relative(root, file));
}
function read(path: string) {
  check(files.has(path), `Missing output: ${path}`);
  return readFileSync(root + path, "utf8");
}

const routes = locales.flatMap((lang) => pages.map((page) => ({ lang, page, path: pagePath(lang, page) })));
const paths = new Set(routes.map(({ path }) => path));
const expected = new Set(["/index.html", "/404.html", ...routes.map(({ path }) => path + "/index.html")]);
for (const path of media) {
  check(files.has(path), `Missing built media: ${path}`);
  if (release) check(readFileSync(root + path).equals(readFileSync("public" + path)), "Unexpected media contents");
}

const manifests = [...files].filter((file) => /^\/assets\/manifest-[\w-]+\.js$/.test(file));
check(manifests.length === 1 && manifests[0], "Expected one route manifest");
const manifest = read(manifests[0]);
const json = manifest.match(/^window\.__reactRouterManifest=(\{.*\});\s*$/s)?.[1];
check(json, "Unexpected route manifest format");
const routeMap: Record<string, { path?: string }> = JSON.parse(json).routes;
check(routeMap["not-found"]?.path === "*" && routeMap["routes/start"]?.path === "/", "Missing start or error route");
for (const page of pages) {
  check(routeMap[page.id]?.path === (page.segment ? `:lang/${page.segment}` : ":lang"), `Manifest route: ${page.id}`);
}
for (const [id, route] of Object.entries(routeMap)) {
  check(!route.path || ["/", "*"].includes(route.path) || pages.some((page) => page.id === id), "Unexpected manifest route");
}
const assets = new Set(Array.from(manifest.matchAll(/"(\/assets\/[\w.-]+\.(?:js|css))"/g), (match) => match[1]));
for (const asset of assets) check(asset && files.has(asset), "Missing manifest asset");

const generated = release ? ["/robots.txt", "/sitemap.xml"] : [];
// No loaders today. A new .data payload must be reviewed before it can ship.
for (const file of files) {
  if (media.has(file)) continue;
  check(expected.has(file) || assets.has(file) || generated.includes(file), "Unregistered build artifact");
  const text = read(file);
  if (release) {
    const decoded = text.replace(/\\u([\da-f]{4})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
    check(!/MEZ_Photos|\/Users\/|\.env\b|BEGIN [\w ]*PRIVATE KEY|sourceMappingURL=|\/Documents\/|\/references\/|\.git\/|(?:password|api[_-]?key|secret|token)\s*[:=]\s*["'`][^"'`]{8}/i.test(decoded),
      `Private or source material in ${file}`);
    // CSS selectors and Tailwind utilities use the lowercase identifier "placeholder".
    const copy = file.endsWith(".js") || file.endsWith(".css")
      ? decoded.replace(/::placeholder|placeholder-color|\{placeholder:|`placeholder`(?=,`selection`)/g, "")
      : decoded;
    check(!/lorem ipsum|local prototype|yerli prototip|локальный прототип|\bTODO\b|\bTBD\b|\bPLACEHOLDER\b|example\.invalid/i.test(copy),
      `Draft content in ${file}`);
  }
  if (file.endsWith(".css")) {
    for (const [, url] of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      if (url && !url.startsWith("data:")) check(files.has(url), `Missing CSS resource in ${file}`);
    }
  }
}

// React serializes the static tags with quoted attributes. Ignore inline script bodies.
function tags(html: string, name: string): Record<string, string>[] {
  return Array.from(html.matchAll(new RegExp("<" + name + "\\b[^>]*>", "gi")), ([tag]) =>
    Object.fromEntries(Array.from(tag.matchAll(/\s([\w-]+)="([^"]*)"/g), ([, key, value]) =>
      [key?.toLowerCase(), decode(value ?? "")])));
}
function decode(value: string) {
  return value.replaceAll("&quot;", '"').replaceAll("&#x27;", "'").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
}
function documentAt(file: string, lang: string, indexable: boolean) {
  const html = read(file).replace(/(<script\b[^>]*>).*?<\/script>/gis, "$1");
  const head = html.match(/<head>(.*?)<\/head>/s)?.[1];
  check(head && tags(html, "html")[0]?.lang === lang, `Invalid document language: ${file}`);
  const metas = tags(head, "meta");
  const links = tags(head, "link");
  function meta(key: string, value: string) {
    const matches = metas.filter((tag) => (tag.name ?? tag.property) === key);
    check(matches.length === 1 && matches[0]?.content === value, `Invalid ${key}: ${file}`);
  }
  meta("robots", indexable ? "index, follow" : "noindex");
  const canonical = links.filter((tag) => tag.rel === "canonical");
  const alternates = links.filter((tag) => tag.rel === "alternate");
  check(canonical.length === Number(indexable) && alternates.length === (indexable ? locales.length : 0), `SEO links: ${file}`);
  if (release) check(!/https?:\/\/(?:localhost|127\.|\[::1\]|0\.0\.0\.0)/i.test(head), `Local SEO address: ${file}`);

  for (const tag of tags(html, "(?:a|link|script|img|video|source|iframe)")) {
    const srcset = tag.srcset ?? tag.imagesrcset;
    const urls = [tag.href, tag.src, tag.poster, ...(srcset ? srcset.split(",").map((item: string) => item.trim().split(" ")[0]) : [])];
    for (const url of urls) {
      if (url === undefined || /^(mailto:|tel:|data:)/.test(url)) continue;
      if (url.startsWith("#")) {
        check(html.includes(`id="${url.slice(1)}"`), `Missing anchor: ${file}`);
        continue;
      }
      if (url.startsWith("https://") && new URL(url).origin !== siteUrl) continue;
      check(url.startsWith("/") || (siteUrl && url.startsWith(siteUrl + "/")), `Invalid URL: ${file}`);
      const target = new URL(url, siteUrl || "https://local.invalid");
      const path = target.pathname;
      if (target.hash) {
        check(paths.has(path) && read(path + "/index.html").includes(`id="${target.hash.slice(1)}"`), `Missing linked anchor: ${file}`);
      }
      check(!url.startsWith("//") && (paths.has(path) || assets.has(path) || media.has(path)), `Broken link or resource: ${file}`);
    }
  }
  return { html, head, meta, canonical, alternates };
}

documentAt("/index.html", defaultLocale, false);
const error = documentAt("/404.html", defaultLocale, false);
check(/<h1[^>]*>404/.test(error.html), "Missing 404 message");
const titles = new Set<string>();
for (const { lang, page, path } of routes) {
  const { html, head, meta, canonical, alternates } = documentAt(path + "/index.html", lang, release);
  const { title, description } = pageMetadata(lang, page.id);
  check(tags(html, "h1").length === 1 && /<h1\b[^>]*>[^<]*\S[^<]*<\/h1>/.test(html), `Invalid H1: ${path}`);
  check(!titles.has(title) && tags(head, "title").length === 1 && decode(head.match(/<title>(.*?)<\/title>/s)?.[1] ?? "") === title, `Invalid title: ${path}`);
  titles.add(title);
  meta("description", description);
  const menu = html.match(/<nav id="site-menu".*?<\/nav>/s)?.[0];
  const footer = html.match(/<footer\b.*?<\/footer>/s)?.[0];
  for (const target of pages) {
    const href = `href="${pagePath(lang, target)}"`;
    check((!target.showInMenu || menu?.includes(href)) && footer?.includes(href), `Missing navigation: ${path}`);
  }
  if (!release) continue;
  check(canonical[0]?.href === siteUrl + path, `Canonical: ${path}`);
  for (const locale of locales) {
    check(alternates.some((tag) => tag.hreflang === locale && tag.href === siteUrl + pagePath(locale, page)), `Hreflang: ${path}`);
  }
  meta("og:title", title);
  meta("og:description", description);
  meta("og:url", siteUrl + path);
  const image = socialImages[page.id];
  if (image) {
    const src = imageProps(image).src;
    check(media.has(src), "Unregistered social image");
    meta("og:image", siteUrl + src);
  } else check(!head.includes('property="og:image"'), "Unapproved social image");
}

if (release) {
  const xml = read("/sitemap.xml");
  const lines = xml.trim().split("\n");
  check(lines.shift() === '<?xml version="1.0" encoding="UTF-8"?>' &&
    lines.shift() === '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' &&
    lines.pop() === "</urlset>" && lines.length === paths.size, "Invalid sitemap");
  for (const path of paths) check(lines.includes(`  <url><loc>${siteUrl + path}</loc></url>`), "Missing canonical sitemap URL");
  check(read("/robots.txt") === `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`, "Invalid robots.txt");
}
console.log(`Verified ${paths.size} ${release ? "public" : "draft"} routes, 404, manifest and ${files.size} files.`);
