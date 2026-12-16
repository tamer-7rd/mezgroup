import { Outlet, useMatches } from "react-router";
import { Footer } from "../components/layout/Footer.tsx";
import { Header } from "../components/layout/Header.tsx";
import { isLocale } from "../config/locales.ts";
import { pages } from "../config/pages.ts";
import { content } from "../content/index.ts";
import NotFound from "./not-found.tsx";

export default function SiteLayout() {
  const match = useMatches().at(-1);
  const lang = match?.params.lang;
  const page = pages.find((entry) => entry.id === match?.id);
  if (!isLocale(lang) || !page) return <NotFound />;

  const copy = content[lang];
  return (
    <>
      <Header locale={lang} page={page} copy={copy} />
      <Outlet context={{ locale: lang, page }} />
      <Footer locale={lang} current={page.id} copy={copy} />
    </>
  );
}
