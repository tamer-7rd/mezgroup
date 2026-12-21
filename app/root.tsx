import "./styles/globals.css";
import { useEffect, type ReactNode } from "react";
import { Links, Outlet, Scripts, ScrollRestoration, useLocation, useMatches, useRouteError } from "react-router";
import { pages, pagePath } from "./config/pages.ts";
import { pageMetadata, socialImages } from "./content/seo.ts";
import { imageProps } from "./lib/imageSources.ts";
import { defaultLocale, isLocale, locales } from "./config/locales.ts";
import { content } from "./content/index.ts";
import { ErrorPage } from "./routes/not-found.tsx";
import { smoothWheelScroll } from "./lib/smoothScroll.ts";

declare const __SITE_ORIGIN__: string;

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const prefix = pathname.split("/")[1];
  const routeId = useMatches().at(-1)?.id;
  const missing = routeId === "not-found";
  const error = useRouteError();
  const locale = !error && !missing && isLocale(prefix) ? prefix : defaultLocale;
  const page = !error && isLocale(prefix) ? pages.find(({ id }) => id === routeId) : undefined;
  const meta = page && pageMetadata(locale, page.id);
  const canonical = page && __SITE_ORIGIN__ && __SITE_ORIGIN__ + pagePath(locale, page);
  const image = page && socialImages[page.id];
  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content={canonical ? "index, follow" : "noindex"} />
        {meta && <>
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
        </>}
        {canonical && page && meta && <>
          <link rel="canonical" href={canonical} />
          {locales.map((lang) => (
            <link key={lang} rel="alternate" hrefLang={lang} href={__SITE_ORIGIN__ + pagePath(lang, page)} />
          ))}
          <meta property="og:title" content={meta.title} />
          <meta property="og:description" content={meta.description} />
          <meta property="og:url" content={canonical} />
          {image && <meta property="og:image" content={__SITE_ORIGIN__ + imageProps(image).src} />}
        </>}
        <link rel="icon" href="data:," />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous"
          href="/fonts/montserrat/montserrat-latin-wght-normal.woff2" />
        {locale !== "en" && (
          <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous"
            href={`/fonts/montserrat/montserrat-${locale === "ru" ? "cyrillic" : "latin-ext"}-wght-normal.woff2`} />
        )}
        <Links />
      </head>
      <body>
        {children}
        {prefix !== "404" && (
          <>
            <ScrollRestoration />
            <Scripts />
          </>
        )}
      </body>
    </html>
  );
}

export default function App() {
  useEffect(() => smoothWheelScroll(), []);
  return <Outlet />;
}

export function ErrorBoundary() {
  return <ErrorPage message={content[defaultLocale].error} />;
}
