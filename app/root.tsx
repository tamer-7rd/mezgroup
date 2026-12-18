import "./styles/globals.css";
import { useEffect, type ReactNode } from "react";
import { Links, Outlet, Scripts, ScrollRestoration, useLocation, useMatches, useRouteError } from "react-router";
import { defaultLocale, isLocale } from "./config/locales.ts";
import { content } from "./content/index.ts";
import { ErrorPage } from "./routes/not-found.tsx";
import { smoothWheelScroll } from "./lib/smoothScroll.ts";

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const prefix = pathname.split("/")[1];
  const missing = useMatches().at(-1)?.id === "not-found";
  const error = useRouteError();
  const locale = !error && !missing && isLocale(prefix) ? prefix : defaultLocale;
  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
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
