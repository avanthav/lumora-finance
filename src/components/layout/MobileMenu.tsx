"use client";

import { useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { LinkItem } from "@/types/content";

interface MobileMenuProps {
  links: LinkItem[];
  cta: LinkItem;
  menuLabel: string;
  navLabel: string;
}

export function MobileMenu({
  links,
  cta,
  menuLabel,
  navLabel,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = () => setIsOpen(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && isOpen) {
      close();
      toggleRef.current?.focus();
    }
  };

  // Close when keyboard focus moves on to the page behind the panel.
  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocus = event.relatedTarget;
    if (nextFocus && !event.currentTarget.contains(nextFocus)) {
      close();
    }
  };

  return (
    <div className="lg:hidden" onKeyDown={handleKeyDown} onBlur={handleBlur}>
      <button
        ref={toggleRef}
        type="button"
        aria-label={menuLabel}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="-mr-2 inline-flex size-11 items-center justify-center rounded-control text-primary hover:bg-surface focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Icon name={isOpen ? "close" : "menu"} className="size-7" />
      </button>

      <nav
        id={panelId}
        aria-label={navLabel}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-background px-5 pt-2 pb-6 shadow-raised sm:px-8"
      >
        <ul className="divide-y divide-border">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className="flex min-h-14 items-center rounded-control text-lg font-medium hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink href={cta.href} onClick={close} className="mt-4 w-full">
          {cta.label}
        </ButtonLink>
      </nav>
    </div>
  );
}
