"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import type { NavigationHref } from "../config/navigation";
import CornerBrackets from "./corner-brackets";

type NavLinkProps = {
  href: NavigationHref;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  showBrackets?: boolean;
};

let activeScrollFrame = 0;

function smoothScrollTo(targetY: number, duration = 950) {
  if (activeScrollFrame) {
    cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = 0;
  }

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (prefersReduced) {
    window.scrollTo({ top: targetY, behavior: "instant" });
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  if (Math.abs(distance) < 2) return;

  const startTime = performance.now();
  const stopEvents = ["wheel", "touchstart", "keydown"] as const;

  const cancel = () => {
    if (activeScrollFrame) {
      cancelAnimationFrame(activeScrollFrame);
      activeScrollFrame = 0;
    }
    stopEvents.forEach((ev) => window.removeEventListener(ev, cancel));
  };

  stopEvents.forEach((ev) =>
    window.addEventListener(ev, cancel, { passive: true, once: true }),
  );

  // Silky ease-in-out quint curve for a tasteful, unhurried glide
  const easeInOutQuint = (t: number) =>
    t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutQuint(progress);
    window.scrollTo({ top: startY + distance * eased, behavior: "instant" });

    if (progress < 1) {
      activeScrollFrame = requestAnimationFrame(step);
    } else {
      cancel();
    }
  };

  activeScrollFrame = requestAnimationFrame(step);
}

export default function NavLink({
  href,
  children,
  className = "",
  onNavigate,
  showBrackets = true,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1 && pathname === "/") {
      const hash = href.slice(hashIndex);
      const id = hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target) {
        event.preventDefault();
        const targetY =
          target.getBoundingClientRect().top + window.scrollY;
        window.history.replaceState(null, "", hash);
        smoothScrollTo(targetY, 950);
      }
      return;
    }

    if (href === "/" && pathname === "/") {
      event.preventDefault();
      window.history.replaceState(null, "", "/");
      smoothScrollTo(0, 900);
    }
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={handleClick}
      className={`group relative inline-flex items-center justify-center focus-visible:outline-none ${className}`}
    >
      {children}
      {showBrackets && <CornerBrackets active={isActive} />}
    </Link>
  );
}
