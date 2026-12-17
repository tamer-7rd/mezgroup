import { pagePath } from "../config/pages.ts";
import { getContactContent } from "../content/index.ts";
import { usePage } from "../lib/usePage.ts";
import { ContactDetails } from "./sections/contact/ContactDetails.tsx";
import { ContactCTA } from "./sections/shared/ContactCTA.tsx";

export default function Contact() {
  const { locale, page } = usePage();
  const copy = getContactContent(locale);
  const path = pagePath(locale, page);
  return (
    <>
      <title>{`${copy.title} | MEZ Group`}</title>
      <meta name="description" content={copy.description} />
      <main className="contact-page">
        <h1 className="title-section">{copy.title}</h1>
        <ContactDetails copy={copy} locale={locale} path={path} />
        <ContactCTA {...copy.cta} message={copy.whatsappMessage} path={path} />
      </main>
    </>
  );
}
