import { whatsappHref } from "../../../content/shared.ts";
import { WhatsAppIcon } from "../../icons.tsx";
import type { SectionProps } from "./shared.ts";

export function ContactCTA({ copy, path }: SectionProps & { path: string }) {
  const { title, text, whatsapp } = copy.contact;
  return (
    <section id="contact-cta" aria-labelledby="contact-title" className="site-width section">
      <div className="contact">
        <h2 id="contact-title" className="title-section">{title}</h2>
        <p>{text}</p>
        <a
          className="btn btn-whatsapp"
          href={whatsappHref(copy.whatsappMessage(path))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            // The absolute page address is only known in the browser
            event.currentTarget.href = whatsappHref(copy.whatsappMessage(window.location.href));
          }}
        >
          <WhatsAppIcon />
          {whatsapp}
        </a>
      </div>
    </section>
  );
}
