import Image from "next/image";
import { Space_Grotesk } from "next/font/google";
import AiAppsCard from "./ai-apps-card";
import ConversionCard from "./conversion-card";
import SaasCityCard from "./saas-city-card";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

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

        @keyframes srv-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        .srv-float-a {
          animation: srv-float 3.6s ease-in-out infinite;
        }

        .srv-float-b {
          animation: srv-float 4.2s ease-in-out -1.2s infinite;
        }

        .srv-float-c {
          animation: srv-float 3.9s ease-in-out -2.2s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .srv-marquee-track,
          .srv-marquee-track-slow,
          .srv-flow-line,
          .srv-flow-line-accent,
          .srv-float-a,
          .srv-float-b,
          .srv-float-c {
            animation: none;
          }
        }
      `}</style>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.18fr_1fr_1.02fr]">
        {/* Row 1: 3 balanced main service cards */}
        <SaasCityCard />

        <ConversionCard />

        {/* Automated Workflows */}
        <article className="flex h-full flex-col rounded-[22px] border border-black/[0.08] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)]">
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

        {/* Row 2, Col 1 (below SaaS Product Builds) — AI-Powered Applications */}
        <AiAppsCard />

        {/* Row 2, Col 2–3: Faster Execution */}
        <article className="flex items-center gap-6 rounded-[24px] border border-black/[0.08] bg-white px-7 py-5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)] lg:col-span-2">
          <svg
            aria-hidden="true"
            className="size-[68px] shrink-0"
            viewBox="0 0 80 80"
            fill="none"
          >
            <defs>
              <radialGradient id="srv-blob-base" cx="38%" cy="22%" r="86%">
                <stop offset="0%" stopColor="#ffdfa0" />
                <stop offset="30%" stopColor="#ffa23d" />
                <stop offset="68%" stopColor="#ff5a0a" />
                <stop offset="100%" stopColor="#e81d00" />
              </radialGradient>
              <radialGradient id="srv-blob-glow" cx="28%" cy="18%" r="42%">
                <stop offset="0%" stopColor="#fff7e0" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ff9b2e" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="srv-blob-rim" cx="72%" cy="68%" r="38%">
                <stop offset="0%" stopColor="#ffc07a" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#ff3300" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M46.5 11.5c5.8-5.2 14.5-1.2 12.1 6.4l-6.4 17.6c-1.1 3.1 1.1 6.3 4.4 6.6l7.8.7c6.8.6 10.1 8.8 5 13.4L34.2 71.1c-5.9 5.3-14.9.8-12.5-6.8l6.2-17.2c1.1-3.1-1.1-6.4-4.4-6.7l-7.5-.7c-6.8-.6-9.9-8.8-4.7-13.4L46.5 11.5Z"
              fill="url(#srv-blob-base)"
              style={{
                filter: "drop-shadow(0 8px 18px rgba(232, 29, 0, 0.24))",
              }}
            />
            <path
              d="M46.5 11.5c5.8-5.2 14.5-1.2 12.1 6.4l-6.4 17.6c-1.1 3.1 1.1 6.3 4.4 6.6l7.8.7c6.8.6 10.1 8.8 5 13.4L34.2 71.1c-5.9 5.3-14.9.8-12.5-6.8l6.2-17.2c1.1-3.1-1.1-6.4-4.4-6.7l-7.5-.7c-6.8-.6-9.9-8.8-4.7-13.4L46.5 11.5Z"
              fill="url(#srv-blob-glow)"
            />
            <path
              d="M46.5 11.5c5.8-5.2 14.5-1.2 12.1 6.4l-6.4 17.6c-1.1 3.1 1.1 6.3 4.4 6.6l7.8.7c6.8.6 10.1 8.8 5 13.4L34.2 71.1c-5.9 5.3-14.9.8-12.5-6.8l6.2-17.2c1.1-3.1-1.1-6.4-4.4-6.7l-7.5-.7c-6.8-.6-9.9-8.8-4.7-13.4L46.5 11.5Z"
              fill="url(#srv-blob-rim)"
            />
          </svg>
          <div className="min-w-0">
            <h2 className="text-[1.75rem] font-medium leading-[1.05] tracking-[-0.03em] text-[#141311] sm:text-[2rem]">
              Faster Execution
            </h2>
            <p className="mt-1.5 text-[14px] text-[#71717a]">
              Ship production-ready features in days, not quarters.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
