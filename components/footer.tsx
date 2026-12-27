import Image from "next/image";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "SaaS Product Builds", href: "/#services" },
      { label: "AI-Powered Apps", href: "/#services" },
      { label: "Automated Workflows", href: "/#services" },
      { label: "Websites", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Products", href: "/products" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Book a meeting", href: "/#contact" },
      { label: "hello@codreal.com", href: "mailto:hello@codreal.com" },
      { label: "X / Twitter", href: "https://x.com" },
      { label: "LinkedIn", href: "https://linkedin.com" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
] as const;

const socials = [
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg
        aria-hidden="true"
        className="size-3.5"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg
        aria-hidden="true"
        className="size-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg
        aria-hidden="true"
        className="size-3.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/codreal-labs",
    icon: (
      <svg
        aria-hidden="true"
        className="size-3.5"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
] as const;

export default function Footer() {
  return (
    <footer
      className={`${spaceGrotesk.className} relative overflow-hidden border-t border-black/[0.06] bg-background text-[#141311]`}
    >
      {/* Top atmospheric soft haze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #ffffff 55%, #fcf7f3 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[976px] px-6 pt-16 sm:px-8 sm:pt-20 lg:px-0">
        {/* Main columns */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_2fr] lg:gap-10">
          {/* Brand */}
          <div className="flex flex-col items-start">
            <Link
              href="/"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
            >
              <Image
                src="/logo.svg"
                alt="Codreal"
                width={112}
                height={23}
              />
            </Link>
            <p className="mt-4 max-w-[270px] text-[13px] leading-relaxed text-[#5e5c57]">
              Codreal turns ideas into websites, apps, and workflows that people
              love to use.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex size-8 items-center justify-center rounded-[8px] border border-black/[0.1] bg-white/75 text-[#27272a] backdrop-blur-sm transition-colors hover:border-[#cc540e]/40 hover:text-[#cc540e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc540e]"
                >
                  {icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[12px] font-semibold tracking-[-0.01em] text-[#141311]">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map(({ label, href }) => {
                    const isExternal = href.startsWith("http");
                    return (
                      <li key={label}>
                        <Link
                          href={href}
                          {...(isExternal
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                          className="text-[12.5px] text-[#5e5c57] transition-colors hover:text-[#141311]"
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Hairline divider + copyright row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-black/[0.08] py-6 text-[11.5px] text-[#5e5c57] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Codreal. All rights reserved.</p>
          <p>
            Built with care by{" "}
            <Link
              href="/"
              className="font-medium text-[#141311] underline decoration-black/20 underline-offset-4 transition-colors hover:text-[#cc540e] hover:decoration-[#cc540e]/40"
            >
              Codreal
            </Link>
          </p>
        </div>
      </div>

      {/* Minimalist grainy dune horizon matched to site width & feathered */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-0 mx-auto -mt-8 h-[160px] w-full max-w-[976px] overflow-hidden sm:h-[210px]"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 42%, #000 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 42%, #000 100%)",
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="ftr-dune-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4d4d8" stopOpacity="0.6" />
              <stop offset="48%" stopColor="#a1a1aa" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#52525b" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="ftr-dune-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffb366" stopOpacity="0.7" />
              <stop offset="45%" stopColor="#f07e11" stopOpacity="0.76" />
              <stop offset="100%" stopColor="#cc540e" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="ftr-dune-3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#b03a05" />
              <stop offset="48%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#141311" />
            </linearGradient>
          </defs>

          {/* Back misty charcoal ridge */}
          <path
            d="M-40 160 C 180 60, 420 15, 680 96 C 940 175, 1180 35, 1480 112 L 1480 240 L -40 240 Z"
            fill="url(#ftr-dune-1)"
          />
          {/* Mid warm golden-orange dune */}
          <path
            d="M-40 132 C 220 198, 490 48, 790 120 C 1060 185, 1260 66, 1480 148 L 1480 240 L -40 240 Z"
            fill="url(#ftr-dune-2)"
          />
          {/* Foreground deep burnt-orange to charcoal horizon */}
          <path
            d="M-40 188 C 280 118, 560 220, 880 148 C 1140 90, 1300 180, 1480 162 L 1480 240 L -40 240 Z"
            fill="url(#ftr-dune-3)"
          />
        </svg>

        {/* Subtle analog film grain overlay */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.28] mix-blend-overlay"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="ftr-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#ftr-grain)" />
        </svg>
      </div>
    </footer>
  );
}
