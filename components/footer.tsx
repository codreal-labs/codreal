import Image from "next/image";
import Link from "next/link";
import NavLink from "./nav-link";
import SelectableCityWindow from "./selectable-city-window";

const platformLinks = [
  { label: "about", href: "/about" },
  { label: "products", href: "/products" },
  { label: "works", href: "/#work" },
  { label: "services", href: "/#services" },
] as const;

const skyline = [
  [0, 54, 92],
  [54, 48, 112],
  [101, 54, 88],
  [154, 48, 126],
  [201, 54, 105],
  [253, 48, 146],
  [300, 50, 119],
  [349, 54, 98],
  [399, 48, 133],
  [446, 54, 109],
  [497, 48, 151],
  [544, 54, 117],
  [596, 48, 139],
  [643, 52, 104],
  [694, 54, 129],
  [747, 48, 94],
  [794, 54, 144],
  [847, 48, 112],
  [894, 54, 130],
  [947, 48, 101],
  [994, 54, 146],
  [1047, 48, 113],
  [1094, 54, 132],
  [1147, 48, 96],
  [1194, 54, 140],
  [1247, 48, 108],
  [1294, 54, 124],
  [1347, 48, 101],
  [1394, 46, 136],
] as const;

function FooterCityscape() {
  return (
    <div className="relative mx-auto h-[190px] w-full max-w-[976px] overflow-hidden bg-white sm:h-[230px]">
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full"
        viewBox="0 0 1440 260"
        preserveAspectRatio="xMidYMax slice"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 1%, #000 99%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 1%, #000 99%, transparent 100%)",
        }}
      >
        <defs>
          <pattern
            id="footer-city-windows"
            width="22"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="4"
              y="4"
              width="6"
              height="8"
              fill="#f4f4ef"
              opacity="0.42"
            />
          </pattern>
        </defs>
        <g fill="#666d67" opacity="0.78">
          <circle cx="80" cy="34" r="1.4" />
          <circle cx="171" cy="58" r="1.2" />
          <circle cx="256" cy="26" r="1.4" />
          <circle cx="365" cy="65" r="1.2" />
          <circle cx="432" cy="29" r="1.3" />
          <circle cx="537" cy="70" r="1.3" />
          <circle cx="648" cy="24" r="1.5" />
          <circle cx="741" cy="52" r="1.2" />
          <circle cx="846" cy="28" r="1.3" />
          <circle cx="935" cy="66" r="1.4" />
          <circle cx="1049" cy="31" r="1.2" />
          <circle cx="1151" cy="57" r="1.4" />
          <circle cx="1250" cy="25" r="1.2" />
          <circle cx="1358" cy="50" r="1.5" />
          <circle cx="1410" cy="31" r="1.2" />
          <circle cx="36" cy="77" r="1.1" />
          <circle cx="319" cy="84" r="1.1" />
          <circle cx="478" cy="54" r="1.1" />
          <circle cx="772" cy="83" r="1.2" />
          <circle cx="1004" cy="77" r="1.2" />
          <circle cx="1207" cy="88" r="1.1" />
          <circle cx="1380" cy="83" r="1.2" />
        </g>
        <circle cx="351" cy="37" r="29" fill="#b9bcb5" />
        <circle cx="365" cy="27" r="27" fill="#ffffff" />
        <g>
          {skyline.map(([x, width, height], index) => {
            const y = 260 - height;
            const fill = index % 3 === 0 ? "#9a9e97" : "#b3b6af";
            return (
              <g key={x}>
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  fill={fill}
                />
                <rect
                  x={x}
                  y={y}
                  width={width}
                  height={height}
                  fill="url(#footer-city-windows)"
                />
              </g>
            );
          })}
        </g>
        <rect x="560" y="20" width="148" height="240" fill="#aeb1aa" />
        <rect
          x="560"
          y="20"
          width="148"
          height="240"
          fill="url(#footer-city-windows)"
        />
        <SelectableCityWindow />
      </svg>

      <p className="absolute left-[52%] top-6 max-w-[42%] font-sans text-[11px] italic leading-[1.35] text-[#333630] sm:top-8 sm:text-sm">
        from dawn till dark.
        <br />
        codreal at work.
      </p>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-white text-[#171815]">
      <div className="mx-auto grid w-full max-w-[976px] grid-cols-1 gap-9 px-6 py-9 sm:px-8 sm:py-11 md:grid-cols-[minmax(0,1.7fr)_minmax(130px,0.65fr)_minmax(180px,0.65fr)] md:gap-10 lg:px-0">
        <div>
          <Link
            href="/"
            className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
          >
            <Image src="/logo.svg" alt="Codreal" width={112} height={23} />
          </Link>
        </div>

        <nav aria-label="Footer platform links">
          <h2 className="font-sans text-[14px] font-medium">Platform</h2>
          <ul className="mt-3 flex flex-col items-start gap-2.5">
            {platformLinks.map(({ label, href }) => (
              <li key={label}>
                <NavLink
                  href={href}
                  showBrackets={false}
                  className="text-[12px] text-[#777970] transition-colors hover:text-[#171815]"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-[14px] font-medium">Get In Touch</h2>
          <Link
            href="mailto:codreal.official@gmail.com"
            className="mt-3 inline-block text-[12px] text-[#777970] transition-colors hover:text-[#171815]"
          >
            codreal.official@gmail.com
          </Link>
          <div className="mt-4 flex items-center gap-4">
            <Link
              href="https://x.com/thecodreal"
              aria-label="X"
              target="_blank"
              rel="noreferrer"
              className="text-[#171815] transition-colors hover:text-[#cc540e]"
            >
              <svg
                aria-hidden="true"
                className="size-[17px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
            <Link
              href="https://www.instagram.com/codreal.co/"
              aria-label="Instagram"
              target="_blank"
              rel="noreferrer"
              className="text-[#171815] transition-colors hover:text-[#cc540e]"
            >
              <svg
                aria-hidden="true"
                className="size-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.5"
                  cy="6.5"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>
            </Link>
            <Link
              href="https://github.com/codreal-labs"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
              className="text-[#171815] transition-colors hover:text-[#cc540e]"
            >
              <svg
                aria-hidden="true"
                className="size-[17px]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 .297a12 12 0 0 0-3.793 23.383c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.334-5.466-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.007 0c2.291-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.841 1.235 2.103 1.235 3.22 0 4.61-2.805 5.624-5.475 5.921.43.372.814 1.102.814 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297Z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <FooterCityscape />
    </footer>
  );
}
