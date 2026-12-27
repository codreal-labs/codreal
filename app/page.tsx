import Hero from "../components/Hero";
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
          <ServicesBento />
        </div>
      </section>
    </main>
  );
}
