import { useEffect, useRef } from "react";
import { Link } from "react-router";

type Props = {
  label: string;
  links: { id: string; href: string; text: string; current: boolean }[];
};

export function CompanyNavigation({ label, links }: Props) {
  const nav = useRef<HTMLElement>(null);
  const current = links.find((link) => link.current)?.href;

  useEffect(() => {
    const bar = nav.current;
    const active = bar?.querySelector<HTMLElement>('[aria-current="page"]');
    if (bar && active && bar.scrollWidth > bar.clientWidth) {
      bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
    }
  }, [current]);

  return (
    <nav className="company-nav" aria-label={label} ref={nav}>
      {links.map((link) => (
        <Link key={link.id} to={link.href} aria-current={link.current ? "page" : undefined}>
          {link.text}
        </Link>
      ))}
    </nav>
  );
}
