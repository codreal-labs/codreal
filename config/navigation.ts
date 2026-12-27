export type NavigationItem = {
  label: string;
  href: `/${string}`;
};

export const navigationItems = [
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/products" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
] as const satisfies readonly NavigationItem[];

export type NavigationHref =
  | (typeof navigationItems)[number]["href"]
  | "/"
  | "/#contact";
