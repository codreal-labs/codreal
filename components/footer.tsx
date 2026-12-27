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
      className={`${spaceGrotesk.className} relative overflow-hidden bg-white text-[#141311]`}
    >
      {/* Full-bleed unified grainy landscape canvas spanning behind the entire footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <Image
          src="/footer-dunes.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom"
        />

        {/* Soft white top transition so the footer melts seamlessly out of the page body */}
        <div
          className="absolute inset-x-0 top-0 h-[56%]"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.92) 38%, rgba(255,255,255,0.55) 72%, rgba(255,255,255,0) 100%)",
          }}
        />

        {/* Unified fine analog grain blanket across the entire footer surface */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.22] mix-blend-overlay"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="ftr-grain-unified">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.88"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#ftr-grain-unified)" />
        </svg>
      </div>

      {/* Contained foreground content floating over the calm airy top half */}
      <div className="relative z-10 mx-auto w-full max-w-[976px] px-6 pb-[210px] pt-16 sm:px-8 sm:pb-[290px] sm:pt-20 lg:px-0 lg:pb-[340px]">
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
            <p className="mt-4 max-w-[270px] text-[13px] leading-relaxed text-[#4a4843]">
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
                  className="inline-flex size-8 items-center justify-center rounded-[8px] border border-black/[0.12] bg-white/70 text-[#27272a] backdrop-blur-sm transition-colors hover:border-[#cc540e]/45 hover:text-[#cc540e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc540e]"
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
                          className="text-[12.5px] text-[#4a4843] transition-colors hover:text-[#141311]"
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

        {/* Hairline divider + copyright row floating in the pale mist above the dune peaks */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-black/[0.1] pt-5 text-[11.5px] text-[#4a4843] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Codreal. All rights reserved.</p>
          <p>
            Built with care by{" "}
            <Link
              href="/"
              className="font-medium text-[#141311] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#cc540e] hover:decoration-[#cc540e]/45"
            >
              Codreal
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
