import type { Metadata } from "next";
import Link from "next/link";
import AboutGallery from "../../components/about-gallery";
import { siteUrl } from "../../config/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Codreal, a software studio and product lab helping founders turn early ideas into useful digital products.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Codreal",
    description:
      "Meet Codreal, a software studio and product lab helping founders turn early ideas into useful digital products.",
    url: `${siteUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <main
      className="flex-1 bg-background text-[#141311]"
    >
      <section className="mx-auto grid w-full max-w-[976px] grid-cols-1 gap-8 overflow-x-clip px-5 py-10 sm:gap-10 sm:px-8 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-0">
        <div>
          <h1 className="font-sans text-[2.4rem] leading-none tracking-[-0.04em] sm:text-[2.8rem]">
            about us.
          </h1>
          <div className="mt-7 space-y-5 text-[13px] leading-[1.8] text-[#5e5c57] sm:mt-10 sm:space-y-6 sm:text-sm">
            <p>
              <span className="font-semibold text-[#141311]">Codreal</span> is
              a software studio and product lab. We help founders and teams
              turn early ideas into useful digital products, from the first
              sketch through engineering and launch.
            </p>
            <p>
              We build web and mobile apps, AI-powered tools, and dependable
              workflows. Clear design, thoughtful details, and technology that
              works for people guide every project.
            </p>
            <p>
              Have a project in mind?{" "}
              <Link
                href="/#contact"
                className="font-medium text-[#141311] underline decoration-black/25 underline-offset-4 transition-colors hover:text-[#cc540e]"
              >
                Let’s talk.
              </Link>
            </p>
          </div>
        </div>

        <AboutGallery />
      </section>
    </main>
  );
}
