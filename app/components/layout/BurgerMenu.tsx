import { useEffect, useRef, type Ref } from "react";
import { Link } from "react-router";
import type { Locale } from "../../config/locales.ts";
import { pages, pagePath, menuCurrent, type PageId } from "../../config/pages.ts";
import type { SiteCopy } from "../../content/shared.ts";

type Props = {
  locale: Locale;
  current: PageId;
  copy: SiteCopy;
  open: boolean;
  trigger: Ref<HTMLButtonElement>;
  onToggle: () => void;
  onClose: () => void;
};

export function BurgerMenu({ locale, current, copy, open, trigger, onToggle, onClose }: Props) {
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) menu.current?.querySelector("a")?.focus();
  }, [open]);

  return (
    <div className="justify-self-start">
      <button
        type="button"
        className="menu-toggle"
        ref={trigger}
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? copy.closeMenu : copy.menu}
        onClick={onToggle}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      {/* Kept in the DOM so the panel can slide; `inert` removes it from focus and the a11y tree */}
      <div className="menu-backdrop" data-open={open} aria-hidden="true" onPointerDown={onClose} />
      <nav
        id="site-menu"
        ref={menu}
        inert={!open}
        data-open={open}
        aria-label={copy.menu}
        className="menu-panel"
      >
        {pages.filter((page) => page.showInMenu).map((page) => (
          <Link
            key={page.id}
            to={pagePath(locale, page)}
            aria-current={menuCurrent(current, page.id)}
            onClick={onClose}
          >
            {copy.navigation[page.id]}
          </Link>
        ))}
      </nav>
    </div>
  );
}
