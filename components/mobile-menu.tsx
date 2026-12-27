"use client";

import { useEffect, useRef, useState } from "react";
import { navigationItems } from "../config/navigation";
import NavLink from "./nav-link";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex size-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full text-muted transition-colors hover:bg-black/[0.04] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground md:hidden"
      >
        <span aria-hidden="true" className="h-px w-5 bg-current" />
        <span aria-hidden="true" className="h-px w-5 bg-current" />
      </button>
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isOpen}
        className="absolute left-0 right-0 top-full z-10 border-y border-black/[0.07] bg-background px-6 py-5 shadow-[0_16px_28px_rgba(0,0,0,0.07)] sm:px-8 md:hidden"
      >
        <ul className="flex flex-col items-stretch gap-1">
          {navigationItems.map(({ label, href }) => (
            <li key={href}>
              <NavLink
                href={href}
                onNavigate={() => setIsOpen(false)}
                className="justify-start rounded-lg px-3 py-3 text-sm font-normal lowercase text-muted transition-colors hover:bg-black/[0.035] hover:text-[#4a4843]"
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
