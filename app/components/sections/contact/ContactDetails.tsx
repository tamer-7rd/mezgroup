import type { ContactContent } from "../../../content/index.ts";
import { contacts, instagram, mapEmbedSrc, mapHref } from "../../../content/shared.ts";
import { WhatsAppLink } from "../../ui/WhatsAppLink.tsx";

type Props = { copy: ContactContent; locale: string; path: string };

/** Grey panel with contacts on the left; the office map overlaps it and runs to the right edge. */
export function ContactDetails({ copy, locale, path }: Props) {
  return (
    <section className="contact-details" aria-label={copy.title}>
      <div className="contact-info">
        <div>
          <h2 className="title-card">{copy.reachTitle}</h2>
          <ul>
            {contacts.phones.map((phone) => (
              <li key={phone.tel}><a href={`tel:${phone.tel}`}>{phone.display}</a></li>
            ))}
            <li><a href={`mailto:${contacts.email}`}>{contacts.email}</a></li>
            <li>
              <WhatsAppLink message={copy.whatsappMessage} path={path}>WhatsApp {contacts.phones[0].display}</WhatsAppLink>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="title-card">{copy.officeTitle}</h2>
          <address>{copy.address}</address>
          <a className="contact-directions" href={mapHref} target="_blank" rel="noopener noreferrer">{copy.directions}</a>
        </div>
        <div>
          <h2 className="title-card">{copy.follow}</h2>
          <ul>
            <li><a className="contact-social" href={contacts.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a className="contact-social" href={instagram.url} target="_blank" rel="noopener noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="contact-map">
        <iframe
          title={copy.mapTitle}
          src={mapEmbedSrc(locale)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
