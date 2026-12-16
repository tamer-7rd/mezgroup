import { Link } from "react-router";
import { defaultLocale } from "../config/locales.ts";
import { content } from "../content/index.ts";

export function ErrorPage({ message }: { message: string }) {
  return (
    <main className="site-width flex flex-1 flex-col justify-center gap-6 py-16">
      <title>{`${message} | MEZ Group`}</title>
      <h1>{message}</h1>
      <Link className="self-start underline" to={`/${defaultLocale}`}>{content[defaultLocale].navigation.home}</Link>
    </main>
  );
}

export default function NotFound() {
  return <ErrorPage message={`404 — ${content[defaultLocale].notFound}`} />;
}
