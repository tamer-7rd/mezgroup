import { Home } from "../components/Home.tsx";
import { getHomeContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";

export default function Page() {
  const { locale } = usePage();
  return <Home locale={locale} copy={getHomeContent(locale)} />;
}
