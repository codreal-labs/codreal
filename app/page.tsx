import AboutSection from "../components/about-section";
import FeaturedWorks from "../components/featured-works";
import Hero from "../components/Hero";
import ProjectCallout from "../components/project-callout";
import ServicesBento from "../components/services-bento";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col" aria-label="Home">
      <Hero />
      <section
        id="services"
        aria-label="Services"
        className="flex min-h-svh items-center overflow-x-clip bg-background text-[#141311]"
      >
        <div className="mx-auto w-full max-w-[976px] px-6 py-12 sm:px-8 sm:py-14 lg:px-0">
          <div className="mb-7 max-w-[62ch] sm:mb-8">
            <h2
              className="relative isolate text-[1.75rem] font-medium leading-[1.02] tracking-[-0.045em] text-[#141311] sm:text-[2.25rem]"
            >
              <span className="relative z-10">
                products built to{" "}
                <span className="relative inline-block px-1 pb-0.5 text-[#141311]">
                  grow
                </span>
              </span>
            </h2>
          </div>
          <ServicesBento />
        </div>
      </section>
      <FeaturedWorks />
      <AboutSection />
      <ProjectCallout />
    </main>
  );
}
