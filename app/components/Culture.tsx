import { content, getCultureStories } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { CultureStory } from "./sections/culture/CultureStory.tsx";

export default function Culture() {
  const { locale } = usePage();
  const { title } = content[locale].company.pages.culture;
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      <div className="culture-stories">
        {getCultureStories(locale).map((story, index) => (
          <CultureStory key={story.id} {...story} priority={index === 0} />
        ))}
      </div>
    </>
  );
}
