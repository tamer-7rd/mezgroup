import { useMatches, useParams } from "react-router";
import { Home } from "../components/Home.tsx";
import { homeCopy } from "../content/home.ts";
import { Footer } from "../components/layout/Footer.tsx";
import { Header } from "../components/layout/Header.tsx";
import { isLocale } from "../config/locales.ts";
import { pages } from "../config/pages.ts";
import { content } from "../content/index.ts";
import NotFound from "./not-found.tsx";

export default function Page() {
  const { lang } = useParams();
  const id = useMatches().at(-1)?.id;
  const page = pages.find((entry) => entry.id === id);
  if (!isLocale(lang) || !page) return <NotFound />;

  const copy = content[lang];
  const heading = copy.navigation[page.id];
  const description = page.id === "home" ? homeCopy[lang].direction.text : copy.draft;
  return (
    <>
      <title>{`${heading} | MEZ Group`}</title>
      <meta name="description" content={`${heading}. ${description}`} />
      <Header locale={lang} page={page} copy={copy} />
      {page.id === "home" ? (
        <Home locale={lang} copy={homeCopy[lang]} />
      ) : (
        <main className="site-width flex flex-1 flex-col justify-center gap-6 py-16">
          <h1>{heading}</h1>
          <p className="draft">{copy.draft}</p>
        </main>
      )}
      <Footer locale={lang} current={page.id} copy={copy} />
    </>
  );
}
