import Link from "next/link";
import { DraggableWord, HeroCanvas } from "./hero-interactions";
import NavLink from "./nav-link";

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
      <HeroCanvas
        className="relative mx-auto grid w-full max-w-[976px] grid-cols-1 items-end gap-7 px-6 pb-14 pt-12 sm:gap-10 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:px-0"
      >
        <div className="relative z-10 isolate">
          <FeatheredLines />
          <div className="relative z-10 flex flex-col items-start gap-3.5 sm:gap-6">
            <h1 className="text-[1.8rem] font-semibold leading-[1] tracking-[-0.055em] sm:text-[2.6rem] lg:text-[3.75rem]">
              <span className="block">Your idea deserves</span>
              <span className="block">
                to be{" "}
                <span className="hero-underline relative inline-block">
                  <DraggableWord word="real" />
                  <svg
                    aria-hidden="true"
                    className="absolute -bottom-[0.08em] left-0 h-[0.16em] w-full overflow-visible"
                    viewBox="0 0 100 8"
                    preserveAspectRatio="none"
                  >
                    <path
                      className="hero-underline-path"
                      d="M1 5 C 12 1, 23 1, 35 4 S 58 8, 71 5 S 89 2, 99 4"
                      pathLength="100"
                    />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="font-sans text-[11px] italic tracking-[0.04em] text-[#8a8278] sm:text-[12px]">
              go on, grab a letter
            </p>
          </div>
        </div>
        <div className="relative z-10 flex flex-col items-start gap-6 sm:gap-8">
          <div className="relative isolate w-full max-w-[650px]">
            <FeatheredLines />
            <p className="relative z-10 text-[13px] leading-relaxed text-[#4a4843] sm:text-lg">
              We bring design, engineering and AI together to help ambitious
              startups turn complex challenges into working products.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <NavLink
              href="/#contact"
              showBrackets={false}
              className="relative z-10 inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-[9px] border border-[#ffb84c] px-5 py-3 text-[12px] font-semibold leading-[1.25] tracking-[-0.01em] text-white shadow-[0_4px_8px_rgba(228,59,0,0.3),inset_0_1px_0_rgba(255,255,255,0.48)] transition-[filter,transform] duration-150 hover:-translate-y-px hover:brightness-105 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4550b]"
              style={{
                background:
                  "linear-gradient(180deg, #ffad2f 0%, #f07e11 50%, #d4550b 100%)",
              }}
            >
              book a meeting
            </NavLink>
            <Link
              href="#work"
              aria-label="see our works"
              className="relative z-10 inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-[10px] border border-[#55555e] px-5 py-3 text-[12px] font-semibold leading-[1.25] tracking-[-0.01em] text-white shadow-[0_4px_8px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.2)] transition-[filter,transform] duration-150 hover:-translate-y-px hover:brightness-110 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
              style={{
                background:
                  "linear-gradient(180deg, #414149 0%, #28282f 100%)",
              }}
            >
              see our works
            </Link>
          </div>
        </div>
      </HeroCanvas>
    </section>
  );
}
