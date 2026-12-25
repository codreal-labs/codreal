"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { NavigationHref } from "../config/navigation";
import CornerBrackets from "./corner-brackets";

type NavLinkProps = {
  href: NavigationHref;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  showBrackets?: boolean;
};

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

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      onClick={onNavigate}
      className={`group relative inline-flex items-center justify-center focus-visible:outline-none ${className}`}
    >
      {children}
      {showBrackets && <CornerBrackets active={isActive} />}
    </Link>
  );
}
