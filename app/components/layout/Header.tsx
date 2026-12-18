import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { locales, type Locale } from "../../config/locales.ts";
import { pagePath, type Page } from "../../config/pages.ts";
import type { SiteCopy } from "../../content/shared.ts";
import { cn } from "../../lib/cn.ts";
import { BurgerMenu } from "./BurgerMenu.tsx";
import { Logo } from "./Logo.tsx";

type Props = {
  locale: Locale;
  page: Page;
  copy: SiteCopy;
};

export function Header({ locale, page, copy }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);

  // Hide on scroll down, reveal on scroll up; stays put while the menu is open
  useEffect(() => {
    const element = header.current;
    if (menuOpen || !element) return;

    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;

      if (y <= element.offsetHeight) setHidden(false);
      // Ignore small jitter (trackpads, iOS bounce); slow scrolling still accumulates
      else if (Math.abs(delta) < 8) return;
      // Keep it visible while a keyboard user is focused inside it
      else if (!element.querySelector(":focus-visible")) setHidden(delta > 0);

      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [menuOpen]);

  useEffect(() => {
    const element = header.current;
    if (!menuOpen || !element) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (!event.composedPath().includes(element)) setMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuTrigger.current?.focus();
  }

  return (
    <header
      className="site-header"
      ref={header}
      data-hidden={hidden ? "true" : undefined}
      // Keyboard users tabbing into a hidden header bring it back
      onFocus={() => setHidden(false)}
      onBlur={(event) => {
        // WebKit can clear focus when a link inside the header is clicked.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setMenuOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") closeMenu();
      }}
    >
      <div className="site-width site-header-bar">
        <BurgerMenu
          locale={locale}
          current={page.id}
          copy={copy}
          open={menuOpen}
          trigger={menuTrigger}
          onToggle={() => setMenuOpen((open) => !open)}
          onClose={closeMenu}
        />
        <Link
          to={`/${locale}`}
          className="justify-self-center"
          aria-label={`MEZ Group — ${copy.navigation.home}`}
          onClick={() => setMenuOpen(false)}
        >
          <Logo />
        </Link>
        <nav className="flex justify-self-end" aria-label={copy.language}>
          {locales.map((language) => (
            <Link
              key={language}
              to={pagePath(language, page)}
              lang={language}
              hrefLang={language}
              preventScrollReset
              aria-current={locale === language ? "page" : undefined}
              className={cn("language-link", locale === language && "is-active")}
              onClick={(event) => {
                if (menuOpen) event.currentTarget.focus();
              }}
            >
              {language.toUpperCase()}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
