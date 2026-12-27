import Link from "next/link";

export default function ProjectCallout() {
  return (
    <section
      id="contact"
      aria-label="Start a project"
      className="bg-background text-[#141311]"
    >
      <div className="mx-auto flex w-full max-w-[976px] flex-col items-center px-6 pb-16 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-12 lg:px-0">
        <h2 className="max-w-[18ch] font-sans text-[clamp(1.9rem,7.2vw,3rem)] leading-[1.05] tracking-[-0.035em]">
          build for the internet generation
        </h2>
        <p className="mt-5 max-w-[520px] text-[13px] leading-relaxed text-[#77736c] sm:text-sm">
          got an idea worth building? let&apos;s turn it into something the
          internet actually cares about.
        </p>
        <Link
          href="mailto:codreal.official@gmail.com?subject=Book%20a%20meeting"
          className="mt-7 inline-flex min-w-[210px] items-center justify-center rounded-[9px] border border-[#ffb84c] bg-[linear-gradient(180deg,#ffad2f_0%,#f07e11_50%,#d4550b_100%)] px-6 py-3 text-[12px] font-semibold text-white shadow-[0_4px_8px_rgba(228,59,0,0.3),inset_0_1px_0_rgba(255,255,255,0.48)] transition-[filter,transform] duration-150 hover:-translate-y-px hover:brightness-105 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
        >
          book a meeting
        </Link>
      </div>
    </section>
  );
}
