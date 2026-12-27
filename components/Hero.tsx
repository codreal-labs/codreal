import Link from "next/link";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

function FeatheredLines() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-6 -inset-y-12 z-0"
      style={{
        backgroundColor: "var(--color-background)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
        maskImage:
          "linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%), linear-gradient(to bottom, transparent 0, #000 48px, #000 calc(100% - 48px), transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%), linear-gradient(to bottom, transparent 0, #000 48px, #000 calc(100% - 48px), transparent 100%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    />
  );
}

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100svh-80px)] items-center overflow-x-clip bg-background text-[#141311]">
      <style>{`
        @keyframes codreal-hero-selection-grow {
          0% {
            transform: scaleX(0);
            opacity: 1;
          }
          26% {
            transform: scaleX(0);
            opacity: 1;
            animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
          }
          84% {
            transform: scaleX(1);
            opacity: 1;
          }
          100% {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        @keyframes codreal-hero-selection-pointer {
          0% {
            left: -50vw;
            top: 52%;
            opacity: 1;
            animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
          }
          16% {
            left: 0;
            top: 52%;
            opacity: 1;
            animation-timing-function: linear;
          }
          26% {
            left: 0;
            top: 52%;
            opacity: 1;
            animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
          }
          84% {
            left: 100%;
            top: 52%;
            opacity: 1;
            animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
          }
          100% {
            left: calc(100% + 2px);
            top: 62%;
            opacity: 1;
          }
        }

        @keyframes codreal-hero-air-wind {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -25;
          }
        }

        @keyframes codreal-hero-selection-edge {
          0% {
            left: 0;
            opacity: 0;
          }
          26% {
            left: 0;
            opacity: 1;
            animation-timing-function: cubic-bezier(0.37, 0, 0.63, 1);
          }
          84% {
            left: 100%;
            opacity: 1;
          }
          100% {
            left: 100%;
            opacity: 1;
          }
        }

        .codreal-hero-selection-target {
          --codreal-hero-selection-duration: 4.2s;
        }

        .codreal-hero-selection {
          transform: scaleX(0);
          transform-origin: left center;
          animation: codreal-hero-selection-grow
            var(--codreal-hero-selection-duration) linear 1 forwards;
        }

        .codreal-hero-selection-edge {
          left: 0;
          opacity: 0;
          animation: codreal-hero-selection-edge
            var(--codreal-hero-selection-duration) linear 1 forwards;
        }

        .codreal-hero-wind-path {
          fill: none;
          stroke-linecap: round;
          stroke-dashoffset: 0;
          opacity: 1;
        }

        .codreal-hero-wind-1 {
          stroke: rgba(113, 113, 122, 0.36);
          stroke-width: 0.85;
          stroke-dasharray: 5 20;
          animation: codreal-hero-air-wind 0.62s linear -0.1s infinite;
        }

        .codreal-hero-wind-2 {
          stroke: rgba(161, 161, 170, 0.48);
          stroke-width: 0.9;
          stroke-dasharray: 4 21;
          animation: codreal-hero-air-wind 0.78s linear -0.34s infinite;
        }

        .codreal-hero-wind-3 {
          stroke: rgba(113, 113, 122, 0.32);
          stroke-width: 0.8;
          stroke-dasharray: 6 19;
          animation: codreal-hero-air-wind 0.56s linear -0.22s infinite;
        }

        .codreal-hero-wind-4 {
          stroke: rgba(161, 161, 170, 0.44);
          stroke-width: 0.9;
          stroke-dasharray: 4 21;
          animation: codreal-hero-air-wind 0.72s linear -0.45s infinite;
        }

        .codreal-hero-wind-5 {
          stroke: rgba(113, 113, 122, 0.38);
          stroke-width: 0.8;
          stroke-dasharray: 5 20;
          animation: codreal-hero-air-wind 0.66s linear -0.05s infinite;
        }

        .codreal-hero-wind-6 {
          stroke: rgba(161, 161, 170, 0.42);
          stroke-width: 0.95;
          stroke-dasharray: 7 18;
          animation: codreal-hero-air-wind 0.58s linear -0.29s infinite;
        }

        .codreal-hero-wind-7 {
          stroke: rgba(113, 113, 122, 0.34);
          stroke-width: 0.8;
          stroke-dasharray: 4 21;
          animation: codreal-hero-air-wind 0.82s linear -0.51s infinite;
        }

        .codreal-hero-wind-8 {
          stroke: rgba(161, 161, 170, 0.46);
          stroke-width: 0.85;
          stroke-dasharray: 6 19;
          animation: codreal-hero-air-wind 0.64s linear -0.17s infinite;
        }

        .codreal-hero-wind-9 {
          stroke: rgba(113, 113, 122, 0.36);
          stroke-width: 0.75;
          stroke-dasharray: 5 20;
          animation: codreal-hero-air-wind 0.74s linear -0.39s infinite;
        }

        .codreal-hero-wind-10 {
          stroke: rgba(161, 161, 170, 0.44);
          stroke-width: 0.85;
          stroke-dasharray: 4 21;
          animation: codreal-hero-air-wind 0.6s linear -0.13s infinite;
        }

        .codreal-hero-selection-pointer {
          left: calc(100% + 2px);
          top: 62%;
          opacity: 0;
          animation: codreal-hero-selection-pointer
            var(--codreal-hero-selection-duration) linear 1 forwards;
          transition: opacity 160ms ease;
        }

        html.codreal-cursor-scrolled .codreal-hero-selection-pointer {
          opacity: 0 !important;
        }

        .codreal-srv-selection {
          transform: scaleX(var(--srv-sel-progress, 0));
          transform-origin: left center;
          opacity: 1;
        }

        .codreal-srv-selection-edge {
          left: calc(var(--srv-sel-progress, 0) * 100%);
          opacity: 0;
          transition: opacity 120ms ease;
        }

        [data-cursor-select="services"][data-selected="true"]
          .codreal-srv-selection-edge {
          opacity: 1;
        }

        @media (prefers-reduced-motion: reduce) {
          .codreal-hero-selection {
            transform: scaleX(1);
            opacity: 1;
            animation: none;
          }

          .codreal-hero-selection-edge {
            left: 100%;
            opacity: 1;
            animation: none;
          }

          .codreal-hero-wind-path {
            opacity: 0;
            animation: none;
          }

          .codreal-hero-selection-pointer {
            left: calc(100% + 2px);
            top: 62%;
            opacity: 1;
            animation: none;
          }
        }
      `}</style>
      <div
        className={`${spaceGrotesk.className} relative mx-auto grid w-full max-w-[976px] grid-cols-1 items-end gap-7 px-6 pb-14 pt-12 sm:gap-10 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:px-0`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, rgba(0, 0, 0, 0.045) 0 1px, transparent 1px 97px)",
          }}
        />
        <div className="relative z-10 isolate">
          <FeatheredLines />
          <div className="relative z-10 flex flex-col items-start gap-3.5 sm:gap-6">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[#4a4843] sm:text-[0.7rem] sm:tracking-[0.2em]">
              Software studio &amp; product lab
            </p>
            <h1 className="text-[1.45rem] font-extrabold leading-[0.95] tracking-[-0.055em] sm:text-[2.6rem] lg:text-[3.75rem]">
              <span className="block">Your idea deserves</span>
              <span className="block">
                to be{" "}
                <span
                  data-cursor-anchor="hero"
                  className="codreal-hero-selection-target relative inline-block px-1.5 pb-0.5 text-[#141311] sm:px-2 sm:pb-1"
                >
                  <span
                    aria-hidden="true"
                    className="codreal-hero-selection pointer-events-none absolute inset-0 z-0 overflow-hidden border-y border-[#cc540e]/45"
                    style={{ backgroundColor: "rgb(204 84 14 / 24%)" }}
                  >
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
                      viewBox="0 0 112 60"
                      preserveAspectRatio="none"
                    >
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-1"
                        d="M-8 6 C 18 3, 42 9, 68 5 C 88 2, 104 8, 120 5"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-2"
                        d="M-8 12 C 16 15, 38 9, 62 13 C 84 16, 102 10, 120 12"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-3"
                        d="M-8 18 C 20 15, 44 21, 70 17 C 90 14, 106 20, 120 17"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-4"
                        d="M-8 24 C 18 27, 42 21, 66 25 C 86 28, 102 22, 120 24"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-5"
                        d="M-8 30 C 16 27, 40 33, 64 29 C 86 26, 104 32, 120 29"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-6"
                        d="M-8 36 C 20 39, 44 33, 68 37 C 88 40, 104 34, 120 36"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-7"
                        d="M-8 42 C 18 39, 42 45, 66 41 C 86 38, 102 44, 120 41"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-8"
                        d="M-8 48 C 16 51, 38 45, 64 49 C 84 52, 102 46, 120 48"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-9"
                        d="M-8 53 C 20 50, 44 56, 70 52 C 90 49, 106 55, 120 52"
                      />
                      <path
                        pathLength="100"
                        className="codreal-hero-wind-path codreal-hero-wind-10"
                        d="M-8 57 C 18 59, 40 55, 66 58 C 86 60, 102 55, 120 57"
                      />
                    </svg>
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[2px] -translate-x-1/2 bg-[#cc540e]"
                  />
                  <span
                    aria-hidden="true"
                    className="codreal-hero-selection-edge pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#cc540e]"
                  />
                  <span className="relative z-10">real</span>
                  <svg
                    aria-hidden="true"
                    className="codreal-hero-selection-pointer pointer-events-none absolute z-20 size-[18px] sm:size-[26px]"
                    viewBox="0 0 24 24"
                    style={{
                      filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.22))",
                    }}
                  >
                    <path
                      d="M4.1 5.6Q3.4 3.4 5.6 4.1L19.6 9.6Q21.2 10.2 19.5 10.8L13.4 12.6Q12.6 12.6 12.6 13.4L10.8 19.5Q10.2 21.2 9.6 19.6Z"
                      fill="#71717a"
                      stroke="#ffffff"
                      strokeLinejoin="round"
                      strokeWidth="1.5"
                    />
                  </svg>
                </span>
              </span>
            </h1>
          </div>
        </div>
        <div className="relative z-10 flex flex-col items-start gap-6 sm:gap-8">
          <div className="relative isolate w-full max-w-[650px]">
            <FeatheredLines />
            <p className="relative z-10 text-[13px] leading-relaxed text-[#4a4843] sm:text-lg">
              Codreal turns ideas into websites and apps that people love to
              use. You bring the vision, we design it, build it and launch it.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#contact"
              className="relative z-10 inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-[10px] px-5 py-3 text-sm font-semibold tracking-[-0.01em] text-white transition-[filter,transform] duration-150 hover:brightness-105 active:translate-y-px active:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4550b]"
              style={{
                background:
                  "linear-gradient(180deg, #ffa033 0%, #f07e11 38%, #d4550b 72%, #b03a05 100%)",
              }}
            >
              book a meeting
            </Link>
            <Link
              href="#work"
              className="relative z-10 inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#27272a] px-5 py-3 text-sm font-semibold tracking-[-0.01em] text-white transition-colors duration-150 hover:bg-[#1c1c1f] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
            >
              see our works
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
