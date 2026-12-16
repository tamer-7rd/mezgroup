import { Link } from "react-router";
import type { Locale } from "../../config/locales.ts";
import { pages, pagePath, type PageId } from "../../config/pages.ts";
import { contacts, developer, instagram, whatsappHref, type SiteCopy } from "../../content/shared.ts";
import { FacebookIcon, InstagramIcon, MailIcon, WhatsAppIcon } from "../icons.tsx";
import { Logo } from "./Logo.tsx";

type FooterColumnKey = "footerCompany" | "footerSolutions";

const pageColumn: Record<PageId, FooterColumnKey> = {
  home: "footerCompany",
  about: "footerCompany",
  culture: "footerCompany",
  contact: "footerCompany",
  products: "footerSolutions",
  services: "footerSolutions",
  portfolio: "footerSolutions",
};

const navColumns: readonly FooterColumnKey[] = ["footerCompany", "footerSolutions"];

const socials = [
  { label: "E-mail", href: `mailto:${contacts.email}`, Icon: MailIcon, external: false },
  { label: "WhatsApp", href: whatsappHref(), Icon: WhatsAppIcon, external: true },
  { label: "Facebook", href: contacts.facebook, Icon: FacebookIcon, external: true },
  { label: `Instagram ${instagram.handle}`, href: instagram.url, Icon: InstagramIcon, external: true },
] as const;

type Props = {
  locale: Locale;
  current: PageId;
  copy: SiteCopy;
};

export function Footer({ locale, current, copy }: Props) {
  return (
    <footer className="site-footer">
      <div className="site-width grid gap-8 py-9 md:grid-cols-[1fr_2fr] md:py-12">
        <Link to={`/${locale}`} className="self-start justify-self-start" aria-label={`MEZ Group — ${copy.navigation.home}`}>
          <Logo />
        </Link>
        <div className="grid gap-10 sm:grid-cols-[2fr_1fr]">
          <nav aria-label={copy.footer} className="grid grid-cols-2 content-start gap-x-6 gap-y-8">
            {navColumns.map((columnKey) => {
              const headingId = `footer-${columnKey}`;
              return (
                <div key={columnKey} className="footer-column" role="group" aria-labelledby={headingId}>
                  <h2 id={headingId} className="footer-heading">{copy[columnKey]}</h2>
                  {pages
                    .filter((page) => pageColumn[page.id] === columnKey)
                    .map((page) => (
                      <Link
                        key={page.id}
                        to={pagePath(locale, page)}
                        aria-current={current === page.id ? "page" : undefined}
                        className="footer-link"
                      >
                        {copy.navigation[page.id]}
                      </Link>
                    ))}
                </div>
              );
            })}
          </nav>
          <section className="footer-column" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className="footer-heading">{copy.navigation.contact}</h2>
            <a className="footer-link" href={`mailto:${contacts.email}`}>{contacts.email}</a>
            <a className="footer-link" href={`tel:${contacts.phone}`}>{contacts.phoneDisplay}</a>
            <ul className="footer-socials">
              {socials.map(({ label, href, Icon, external }) => (
                <li key={label}>
                  <a
                    className="footer-social"
                    href={href}
                    aria-label={label}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <div className="site-width site-footer-base">
        <p>© 2026 MEZ Group</p>
        <p>
          {copy.credits}{" "}
          <a className="footer-credit" href={developer.url} target="_blank" rel="noopener noreferrer">{developer.name}</a>
        </p>
      </div>
    </footer>
  );
}
