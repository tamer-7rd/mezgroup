import type { ReactNode } from "react";
import { whatsappHref } from "../../content/shared.ts";

type Props = {
  /** Localized opening message; receives the address of the page it was sent from. */
  message: (pageUrl: string) => string;
  /** Path used in the pre-rendered link, before the absolute address is known. */
  path: string;
  className?: string;
  children: ReactNode;
};

export function WhatsAppLink({ message, path, className, children }: Props) {
  return (
    <a
      className={className}
      href={whatsappHref(message(path))}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        // Only share the registered page path, never the visitor's query or fragment.
        event.currentTarget.href = whatsappHref(message(window.location.origin + path));
      }}
    >
      {children}
    </a>
  );
}
