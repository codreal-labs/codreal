import Image from "next/image";
import { navigationItems } from "../config/navigation";
import MobileMenu from "./mobile-menu";
import NavLink from "./nav-link";

export default function Navbar() {
  return (
    <header className="relative z-50 w-full">
      <div className="relative mx-auto flex w-full max-w-[976px] items-center justify-between px-6 py-6 sm:px-8 lg:px-0">
        <NavLink href="/" className="p-0" showBrackets={false}>
          <Image
            src="/logo.svg"
            alt="Codreal"
            width={112}
            height={23}
            priority
          />
        </NavLink>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-9">
            {navigationItems.map(({ label, href }) => (
              <li key={href}>
                <NavLink
                  href={href}
                  className="px-3 py-2 text-xs font-normal lowercase text-muted transition-colors hover:text-[#4a4843]"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
