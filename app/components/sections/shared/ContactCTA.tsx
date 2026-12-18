import { contacts } from "../../../content/shared.ts";
import { PhoneIcon, WhatsAppIcon } from "../../icons.tsx";
import { WhatsAppLink } from "../../ui/WhatsAppLink.tsx";

type Props = {
  title: string;
  text: string;
  whatsapp: string;
  phoneLabel: string;
  message: (pageUrl: string) => string;
  path: string;
};

/** WhatsApp call to action and direct phone link closing Home and Contact. */
export function ContactCTA({ title, text, whatsapp, phoneLabel, message, path }: Props) {
  return (
    <section id="contact-cta" aria-labelledby="contact-title" className="site-width section">
      <div className="contact">
        <h2 id="contact-title" className="title-section">{title}</h2>
        <p>{text}</p>
        <div className="contact-phones">
          {contacts.phones.map((phone) => (
            <a key={phone.tel} className="contact-phone" href={`tel:${phone.tel}`}>
              <PhoneIcon />
              <span>{phoneLabel} {phone.display}</span>
            </a>
          ))}
        </div>
        <WhatsAppLink className="btn btn-whatsapp" message={message} path={path}>
          <WhatsAppIcon />
          {whatsapp}
        </WhatsAppLink>
      </div>
    </section>
  );
}
