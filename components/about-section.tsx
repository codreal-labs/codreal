import Link from "next/link";
import AboutGallery from "./about-gallery";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Codreal"
      className="overflow-x-clip bg-background text-[#141311]"
    >
      <div className="mx-auto grid w-full max-w-[976px] grid-cols-1 gap-8 px-6 pb-14 pt-10 sm:px-8 sm:pb-16 sm:pt-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-0">
        <div>
          <h2 className="font-sans text-[2.4rem] leading-none tracking-[-0.04em] sm:text-[2.8rem]">
            about us.
          </h2>

          <div className="mt-10 space-y-5 text-[13px] leading-[1.8] text-[#5e5c57] sm:text-sm">
            <p>
              <span className="font-semibold text-[#141311]">Codreal</span> is
              a software studio and product lab built around a simple idea:
              useful digital products begin with clear thinking.
            </p>
            <p>
              We work across strategy, design, engineering, AI, and product
              launches to turn early ideas into experiences that feel polished,
              dependable, and easy to use.
            </p>
            <p>
              From first conversations to full releases, we stay close to the
              work and the people behind it.
            </p>
            <p>
              Have a project in mind?{" "}
              <Link
                href="/#contact"
                className="font-medium text-[#141311] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#cc540e]"
              >
                Let&apos;s talk.
              </Link>
            </p>
          </div>
        </div>

        <AboutGallery />
      </div>
    </section>
  );
}
