import Link from "next/link";
import { Instrument_Serif, Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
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
    <section
      className="flex flex-1 items-end overflow-x-clip bg-background text-[#141311]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to right, rgba(0, 0, 0, 0.06) 0 1px, transparent 1px 95px)",
      }}
    >
      <style>{`
        @keyframes codreal-hero-selection-grow {
          0% {
            transform: scaleX(0);
            opacity: 1;
          }
          13.04% {
            transform: scaleX(0);
            opacity: 1;
            animation-timing-function: cubic-bezier(0.42, 0, 0.58, 1);
          }
          39.13% {
            transform: scaleX(1);
            opacity: 1;
          }
          78.26% {
            transform: scaleX(1);
            opacity: 1;
            animation-timing-function: ease-in-out;
          }
          86.96% {
            transform: scaleX(1);
            opacity: 0;
          }
          100% {
            transform: scaleX(0);
            opacity: 0;
          }
        }

        @keyframes codreal-hero-selection-pointer {
          0% {
            left: calc(100% + 0.2em);
            top: calc(50% + 0.3em);
            opacity: 1;
            animation-timing-function: cubic-bezier(0.22, 0.61, 0.36, 1);
          }
          7.61% {
            left: 0;
            top: calc(50% - 6px);
            opacity: 1;
            animation-timing-function: linear;
          }
          13.04% {
            left: 0;
            top: calc(50% - 6px);
            opacity: 1;
            animation-timing-function: cubic-bezier(0.42, 0, 0.58, 1);
          }
          39.13% {
            left: 100%;
            top: calc(50% - 6px);
            opacity: 1;
          }
          78.26% {
            left: 100%;
            top: calc(50% - 6px);
            opacity: 1;
            animation-timing-function: ease-in-out;
          }
          86.96% {
            left: calc(100% + 0.2em);
            top: calc(50% + 0.3em);
            opacity: 0;
          }
          100% {
            left: calc(100% + 0.2em);
            top: calc(50% + 0.3em);
            opacity: 0;
          }
        }

        .codreal-hero-selection-target {
          --codreal-hero-selection-duration: 4.6s;
        }

        .codreal-hero-selection {
          transform: scaleX(0);
          transform-origin: left center;
          animation: codreal-hero-selection-grow
            var(--codreal-hero-selection-duration) linear infinite;
        }

        .codreal-hero-selection-pointer {
          left: calc(100% + 0.2em);
          top: calc(50% + 0.3em);
          opacity: 0;
          width: 28px;
          height: 28px;
          animation: codreal-hero-selection-pointer
            var(--codreal-hero-selection-duration) linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .codreal-hero-selection {
            transform: scaleX(1);
            opacity: 1;
            animation: none;
          }

          .codreal-hero-selection-pointer {
            display: none;
            animation: none;
          }
        }
      `}</style>
      <div
        className={`${spaceGrotesk.className} mx-auto grid w-full max-w-[976px] grid-cols-1 items-end gap-10 px-6 pb-20 pt-24 sm:px-8 lg:grid-cols-[2fr_1fr] lg:gap-16 lg:px-0`}
      >
        <div className="relative isolate">
          <FeatheredLines />
          <div className="relative z-10 flex flex-col items-start gap-6">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#4a4843]">
              Software studio &amp; product lab
            </p>
            <h1 className="text-[clamp(1.75rem,6.2vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.055em]">
              <span className="block">Your idea deserves</span>
              <span className="block">
                to be{" "}
                <span
                  className={`${instrumentSerif.className} codreal-hero-selection-target relative inline-block font-normal tracking-[-0.02em] text-[#141311]`}
                >
                  <span
                    aria-hidden="true"
                    className="codreal-hero-selection pointer-events-none absolute inset-0 z-0"
                    style={{ backgroundColor: "rgb(204 84 14 / 28%)" }}
                  >
                    <span className="absolute inset-y-0 left-0 w-[2px] bg-[#cc540e]" />
                    <span className="absolute inset-y-0 right-0 w-[2px] bg-[#cc540e]" />
                  </span>
                  <span className="relative z-10">real.</span>
                  <svg
                    aria-hidden="true"
                    className="codreal-hero-selection-pointer pointer-events-none absolute z-20"
                    viewBox="0 0 28 28"
                  >
                    <path
                      d="M1 1V26L8 19L13 27L17 25L12 17H26L1 1Z"
                      fill="#cc540e"
                      stroke="#141311"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
              </span>
            </h1>
          </div>
        </div>
        <div className="flex flex-col items-start gap-8">
          <div className="relative isolate w-full max-w-[650px]">
            <FeatheredLines />
            <p className="relative z-10 text-base leading-relaxed text-[#4a4843] sm:text-lg">
              Codreal turns ideas into websites and apps that people love to
              use. You bring the vision, we design it, build it and launch it.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <Link
              href="#work"
              className="relative z-10 rounded-[6px] bg-[#cc540e] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#a8440a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
            >
              See our work
            </Link>
            <Link
              href="#contact"
              className="relative z-10 rounded-[6px] bg-[#000000] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#2b2b2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
            >
              Book a meeting
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
