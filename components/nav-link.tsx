"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";
import type { NavigationHref } from "../config/navigation";
import CornerBrackets from "./corner-brackets";

type NavLinkProps = {
  href: NavigationHref;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onNavigate?: () => void;
  showBrackets?: boolean;
};

let activeScrollFrame = 0;
let removeScrollCancelListeners: (() => void) | null = null;
let pendingScrollHash: string | null = null;

function stopSmoothScroll() {
  if (activeScrollFrame) {
    cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = 0;
  }
  removeScrollCancelListeners?.();
  removeScrollCancelListeners = null;
}

function smoothScrollTo(targetY: number) {
  stopSmoothScroll();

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

  const duration = Math.min(800, Math.max(320, Math.abs(distance) * 0.45));
  const startTime = performance.now();
  const stopEvents = ["wheel", "touchstart", "keydown"] as const;

  const cancel = () => {
    stopSmoothScroll();
  };

  stopEvents.forEach((ev) =>
    window.addEventListener(ev, cancel, { passive: true, once: true }),
  );
  removeScrollCancelListeners = () =>
    stopEvents.forEach((ev) => window.removeEventListener(ev, cancel));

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
  style,
  onNavigate,
  showBrackets = true,
}: NavLinkProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  useEffect(() => {
    if (pathname !== "/" || pendingScrollHash === null) return;

    const hash = pendingScrollHash;
    pendingScrollHash = null;
    let frame = 0;

    const scrollToTarget = () => {
      const target = document.getElementById(hash.slice(1));
      if (!target) {
        frame = window.requestAnimationFrame(scrollToTarget);
        return;
      }

      window.history.replaceState(null, "", hash);
      const targetY =
        target.getBoundingClientRect().top + window.scrollY - 24;
      smoothScrollTo(targetY);
    };

    frame = window.requestAnimationFrame(scrollToTarget);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();

    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const route = href.slice(0, hashIndex) || "/";
      const hash = href.slice(hashIndex);
      if (route !== pathname && route === "/") {
        event.preventDefault();
        pendingScrollHash = hash;
        router.push(route);
        return;
      }

      if (route !== pathname) return;

      const id = hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target) {
        event.preventDefault();
        const targetY =
          target.getBoundingClientRect().top + window.scrollY - 24;
        window.history.replaceState(null, "", hash);
        smoothScrollTo(targetY);
      }
      return;
    }

    if (href === "/" && pathname === "/") {
      event.preventDefault();
      window.history.replaceState(null, "", "/");
      smoothScrollTo(0);
    }
  }

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={handleClick}
      className={`group relative inline-flex items-center justify-center focus-visible:outline-none ${className}`}
      style={style}
    >
      {children}
      {showBrackets && <CornerBrackets active={isActive} />}
    </Link>
  );
}
