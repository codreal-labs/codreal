import { Space_Grotesk } from "next/font/google";
import FeaturedWorks from "../components/featured-works";
import Hero from "../components/Hero";
import ScrollCursor from "../components/scroll-cursor";
import ServicesBento from "../components/services-bento";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

export default function Home() {
  return (
    <main className="flex flex-1 flex-col" aria-label="Home">
      <ScrollCursor />
      <Hero />
      <section
        id="services"
        aria-label="Services"
        className={`${spaceGrotesk.className} flex min-h-svh items-center overflow-x-clip bg-background text-[#141311]`}
      >
        <div className="mx-auto w-full max-w-[976px] px-6 py-12 sm:px-8 sm:py-14 lg:px-0">
          <div className="mb-7 max-w-[62ch] sm:mb-8">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[#71717a]">
              services
            </p>
            <p className="mt-2 text-[1.15rem] font-medium leading-[1.35] tracking-[-0.025em] text-[#4a4843] sm:text-[1.45rem]">
              from idea to launch, we craft{" "}
              <span
                data-cursor-select="services"
                data-selected="false"
                className="relative inline-block px-1 pb-0.5 font-semibold text-[#141311]"
              >
                <span
                  aria-hidden="true"
                  className="codreal-scroll-selection-fill pointer-events-none absolute inset-0 z-0 overflow-hidden border-y border-[#cc540e]/45"
                />
                <span
                  aria-hidden="true"
                  className="codreal-scroll-selection-left pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#cc540e]"
                />
                <span
                  aria-hidden="true"
                  className="codreal-scroll-selection-right pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#cc540e]"
                />
                <span className="relative z-10">software built to grow</span>
              </span>
              <span className="-ml-0.5">.</span>
            </p>
          </div>
          <ServicesBento />
        </div>
      </section>
      <FeaturedWorks />
    </main>
  );
}
