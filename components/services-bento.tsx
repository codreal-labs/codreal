import Image from "next/image";
import { Space_Grotesk } from "next/font/google";
import ConversionCard from "./conversion-card";
import SaasCityCard from "./saas-city-card";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

const marqueeItems = [
  "SaaS Builds",
  "AI Applications",
  "Automated Workflows",
  "Conversion Websites",
  "Multi-Tenant Auth",
  "API Pipelines",
];

const workflowTools = [
  {
    name: "Next.js",
    icon: (
      <span className="font-mono text-[10px] font-bold tracking-[-0.04em] text-[#141311]">
        N.js
      </span>
    ),
  },
  {
    name: "OpenAI",
    icon: (
      <svg
        aria-hidden="true"
        className="size-4 text-[#141311]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
      </svg>
    ),
  },
  {
    name: "Database",
    icon: (
      <svg
        aria-hidden="true"
        className="size-4 text-[#cc540e]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
        <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
      </svg>
    ),
  },
  {
    name: "Mail",
    icon: (
      <svg
        aria-hidden="true"
        className="size-4 text-[#27272a]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    ),
  },
  {
    name: "Calendar",
    icon: (
      <svg
        aria-hidden="true"
        className="size-4 text-[#cc540e]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </svg>
    ),
  },
  {
    name: "Tables",
    icon: (
      <svg
        aria-hidden="true"
        className="size-4 text-[#27272a]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3.5" y="4" width="17" height="16" rx="2" />
        <path d="M3.5 9.5h17M9.5 9.5V20M3.5 14.5h17" />
      </svg>
    ),
  },
  {
    name: "Stripe",
    icon: (
      <span className="font-sans text-[11px] font-bold text-[#141311]">S</span>
    ),
  },
  {
    name: "Vercel",
    icon: (
      <svg
        aria-hidden="true"
        className="size-3.5 text-[#141311]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 3 22 20H2L12 3Z" />
      </svg>
    ),
  },
];

export default function ServicesBento() {
  return (
    <div className={`${spaceGrotesk.className} w-full`}>
      <style>{`
        @keyframes srv-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .srv-marquee-track {
          display: flex;
          width: max-content;
          animation: srv-marquee 26s linear infinite;
        }

        .srv-marquee-track-slow {
          display: flex;
          width: max-content;
          animation: srv-marquee 30s linear infinite;
        }

        @keyframes srv-dash {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -24;
          }
        }

        .srv-flow-line {
          stroke-dasharray: 4 4;
          animation: srv-dash 1.2s linear infinite;
        }

        .srv-flow-line-accent {
          stroke-dasharray: 5 4;
          animation: srv-dash 0.95s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .srv-marquee-track,
          .srv-marquee-track-slow,
          .srv-flow-line,
          .srv-flow-line-accent {
            animation: none;
          }
        }
      `}</style>

      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.25fr_1fr_1.05fr] lg:grid-rows-[68px_minmax(250px,auto)_74px]">
        {/* 1. Left tall card — SaaS Product Builds interactive isometric city */}
        <SaasCityCard />

        {/* 2. Center main card — Conversion Focused Websites (spans rows 1–2) */}
        <ConversionCard />

        {/* 3. Top-right pill marquee strip */}
        <div
          aria-hidden="true"
          className="relative flex h-[68px] items-center overflow-hidden rounded-[20px] border border-black/[0.06] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          <div
            className="w-full overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%)",
            }}
          >
            <div className="srv-marquee-track gap-2.5">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-[10px] border border-black/[0.07] bg-[#fafaf9] px-3 py-1.5 text-[11.5px] font-medium text-[#27272a]"
                >
                  <span
                    className={`size-2 rounded-[3px] ${
                      i % 2 === 0 ? "bg-[#cc540e]" : "bg-[#27272a]"
                    }`}
                  />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Mid-right card — Automated Workflows (minimalist node diagram) */}
        <article className="flex flex-col rounded-[22px] border border-black/[0.06] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div
            className="relative mb-4 h-[154px] w-full overflow-hidden rounded-[14px] border border-black/[0.05] bg-[#fafaf9]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(20, 19, 17, 0.09) 0.85px, transparent 0.85px)",
              backgroundSize: "16px 16px",
            }}
          >
            <div className="relative mx-auto h-full w-full max-w-[268px]">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
                viewBox="0 0 268 154"
              >
                <path
                  d="M62 42 C 92 42, 90 77, 112 77"
                  fill="none"
                  stroke="#a1a1aa"
                  strokeWidth="1"
                  className="srv-flow-line"
                />
                <path
                  d="M62 112 C 92 112, 90 77, 112 77"
                  fill="none"
                  stroke="#a1a1aa"
                  strokeWidth="1"
                  className="srv-flow-line"
                />
                <path
                  d="M156 77 C 182 77, 180 52, 206 52"
                  fill="none"
                  stroke="#cc540e"
                  strokeWidth="1.05"
                  className="srv-flow-line-accent"
                />
                <circle cx="62" cy="42" r="1.6" fill="#71717a" />
                <circle cx="62" cy="112" r="1.6" fill="#71717a" />
                <circle cx="112" cy="77" r="1.6" fill="#27272a" />
                <circle cx="156" cy="77" r="1.6" fill="#27272a" />
                <circle cx="206" cy="52" r="1.75" fill="#cc540e" />
              </svg>

              {/* Left top orange mail tile */}
              <div
                className="absolute left-[20px] top-[22px] flex size-10 items-center justify-center rounded-[10px] border border-[#b03a05]/30 text-white shadow-[0_2px_8px_rgba(204,84,14,0.18)]"
                style={{
                  background:
                    "linear-gradient(180deg, #f07e11 0%, #cc540e 100%)",
                }}
              >
                <svg
                  aria-hidden="true"
                  className="size-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 7 8.5 6 8.5-6" />
                </svg>
              </div>

              {/* Left bottom white table tile */}
              <div className="absolute bottom-[22px] left-[20px] flex size-10 items-center justify-center rounded-[10px] border border-black/[0.1] bg-white text-[#27272a] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <svg
                  aria-hidden="true"
                  className="size-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3.5" y="4" width="17" height="16" rx="2" />
                  <path d="M3.5 9.5h17" />
                  <path d="M9.5 9.5V20" />
                  <path d="M3.5 14.5h17" />
                </svg>
              </div>

              {/* Center Codreal hub */}
              <div className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[10px] border border-black/[0.12] bg-white shadow-[0_2px_10px_rgba(20,19,17,0.05)]">
                <span className="relative inline-block h-[12px] w-[24px] overflow-hidden">
                  <Image
                    src="/logo.svg"
                    alt="Codreal"
                    width={112}
                    height={23}
                    className="h-full w-auto max-w-none"
                  />
                </span>
              </div>

              {/* Right orange-bordered calendar check tile */}
              <div className="absolute right-[20px] top-[32px] flex size-10 items-center justify-center rounded-[10px] border border-[#cc540e]/50 bg-white text-[#141311] shadow-[0_2px_8px_rgba(204,84,14,0.08)]">
                <svg
                  aria-hidden="true"
                  className="size-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.55"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
                  <path d="M3.5 10h17" />
                  <path d="M8 3v4M16 3v4" />
                  <path d="m9 15 2 2 4-4" stroke="#cc540e" strokeWidth="1.75" />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            <h2 className="text-[1.05rem] font-semibold tracking-[-0.025em] text-[#141311]">
              Automated Workflows
            </h2>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5e5c57]">
              Link your favorite tools and skip the busywork. We build reliable
              workflows that run on their own so your team can focus on what
              matters.
            </p>
          </div>
        </article>

        {/* 5. Bottom wide strip — AI-Powered Applications */}
        <article className="flex flex-col justify-center gap-4 overflow-hidden rounded-[20px] border border-black/[0.06] bg-white px-6 py-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:flex-row sm:items-center sm:gap-6 lg:col-span-2 lg:h-[74px] lg:py-0">
          <div className="shrink-0">
            <h2 className="whitespace-nowrap text-[13px] font-semibold tracking-[-0.02em] text-[#141311]">
              AI-Powered Applications
            </h2>
            <p className="whitespace-nowrap text-[11px] text-[#71717a]">
              Copilots, RAG &amp; smart agents
            </p>
          </div>

          <div
            className="min-w-0 flex-1 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            }}
          >
            <div className="srv-marquee-track-slow gap-2.5">
              {[...workflowTools, ...workflowTools].map((tool, i) => (
                <div
                  key={`${tool.name}-${i}`}
                  title={tool.name}
                  className="flex size-10 shrink-0 items-center justify-center rounded-[11px] border border-black/[0.07] bg-[#fafaf9]"
                >
                  {tool.icon}
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
