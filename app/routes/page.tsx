import { Home } from "../components/Home.tsx";
import { content, getHomeContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";

export default function Page() {
  const { locale: lang, page } = usePage();
  const copy = content[lang];
  const heading = copy.navigation[page.id];
  const home = page.id === "home" ? getHomeContent(lang) : undefined;
  const description = home?.direction.text ?? copy.draft;
  return (
    <>
      <title>{`${heading} | MEZ Group`}</title>
      <meta name="description" content={`${heading}. ${description}`} />
      {home ? (
        <Home locale={lang} copy={home} />
      ) : (
        <main className="site-width flex flex-1 flex-col justify-center gap-6 py-16">
          <h1 className="title-section">{heading}</h1>
          <p className="draft">{copy.draft}</p>
        </main>
      )}
    </>
  );
}
