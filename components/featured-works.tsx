"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
});

const CATEGORIES = [
  "Featured",
  "SaaS",
  "Web",
  "AI",
  "Automation",
  "UI/UX",
] as const;

type Category = (typeof CATEGORIES)[number];

type Project = {
  id: string;
  title: string;
  description: string;
  categories: Exclude<Category, "Featured">[];
  featured: boolean;
  skills: string[];
  variant: "dashboard" | "agent" | "storefront" | "pipeline";
};

const PROJECTS: Project[] = [
  {
    id: "codreal-cloud",
    title: "Codreal Cloud",
    description:
      "Multi-tenant analytics platform built from schema to launch with realtime billing, dashboards, and team roles.",
    categories: ["SaaS", "Web", "UI/UX"],
    featured: true,
    skills: ["Next.js", "TypeScript", "Postgres", "Stripe", "SaaS"],
    variant: "dashboard",
  },
  {
    id: "pulse-ops",
    title: "Pulse Ops",
    description:
      "Autonomous support triage and RAG assistant wired directly into docs, ticketing pipelines, and Slack.",
    categories: ["AI", "Automation"],
    featured: true,
    skills: ["AI Agents", "RAG", "OpenAI", "Webhooks", "Node.js"],
    variant: "agent",
  },
  {
    id: "kite-storefront",
    title: "Kite Storefront",
    description:
      "Clear, conversion focused marketing site and checkout flow designed to turn visits into booked demos.",
    categories: ["Web", "UI/UX"],
    featured: true,
    skills: ["Next.js", "Tailwind", "UI/UX", "Motion", "Web"],
    variant: "storefront",
  },
  {
    id: "relay-sync",
    title: "Relay Sync",
    description:
      "Reliable event pipeline connecting CRMs, email triggers, and calendars with zero manual steps in between.",
    categories: ["Automation", "SaaS"],
    featured: true,
    skills: ["Automation", "APIs", "Queues", "TypeScript", "Cron"],
    variant: "pipeline",
  },
];

function MiniPreview({ variant }: { variant: Project["variant"] }) {
  if (variant === "dashboard") {
    return (
      <div className="mt-2 flex flex-1 flex-col gap-1.5 rounded-[5px] bg-[#0f0e0d] p-2">
        <div className="grid grid-cols-3 gap-1">
          <div className="rounded-[3px] bg-white/[0.06] p-1">
            <div className="h-1 w-4 rounded-full bg-white/30" />
            <div className="mt-1 h-1.5 w-6 rounded-full bg-[#ffa033]" />
          </div>
          <div className="rounded-[3px] bg-white/[0.06] p-1">
            <div className="h-1 w-5 rounded-full bg-white/30" />
            <div className="mt-1 h-1.5 w-5 rounded-full bg-white/75" />
          </div>
          <div className="rounded-[3px] bg-white/[0.06] p-1">
            <div className="h-1 w-4 rounded-full bg-white/30" />
            <div className="mt-1 h-1.5 w-6 rounded-full bg-white/75" />
          </div>
        </div>
        <div className="mt-auto flex h-8 items-end gap-1 rounded-[3px] bg-white/[0.04] px-1.5 pb-1 pt-2">
          {[38, 52, 46, 68, 60, 82, 74, 100].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-[1.5px]"
              style={{
                height: `${h}%`,
                background: i >= 6 ? "#f07e11" : "rgba(255,255,255,0.22)",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "agent") {
    return (
      <div className="mt-2 flex flex-1 flex-col justify-between gap-1.5 rounded-[5px] bg-[#0f0e0d] p-2">
        <div className="w-[78%] rounded-[4px] bg-white/[0.08] px-1.5 py-1.5">
          <div className="h-1 w-4/5 rounded-full bg-white/45" />
          <div className="mt-1 h-1 w-1/2 rounded-full bg-white/20" />
        </div>
        <div className="ml-auto w-[84%] rounded-[4px] border border-[#f07e11]/35 bg-[#f07e11]/12 px-1.5 py-1.5">
          <div className="h-1 w-full rounded-full bg-[#ffa033]/85" />
          <div className="mt-1 h-1 w-2/3 rounded-full bg-white/30" />
        </div>
        <div className="flex gap-1">
          <span className="h-1.5 w-5 rounded-full bg-white/20" />
          <span className="h-1.5 w-7 rounded-full bg-[#f07e11]/70" />
        </div>
      </div>
    );
  }

  if (variant === "storefront") {
    return (
      <div className="mt-2 flex flex-1 flex-col justify-between rounded-[5px] bg-[#0f0e0d] p-2">
        <div className="flex items-center justify-between">
          <span className="h-1 w-5 rounded-full bg-white/50" />
          <div className="flex gap-1">
            <span className="h-1 w-3 rounded-full bg-white/20" />
            <span className="h-1 w-3 rounded-full bg-white/20" />
          </div>
        </div>
        <div className="grid grid-cols-[1.2fr_1fr] items-center gap-1.5">
          <div className="flex flex-col gap-1">
            <span className="h-1.5 w-full rounded-[2px] bg-white/80" />
            <span className="h-1.5 w-3/4 rounded-[2px] bg-white/55" />
            <span className="mt-1 h-2.5 w-8 rounded-[3px] bg-[#f07e11]" />
          </div>
          <div className="h-9 rounded-[4px] border border-white/10 bg-white/[0.06] p-1">
            <span className="block h-4 rounded-[2px] bg-white/15" />
            <span className="mt-1 block h-1 w-3/4 rounded-full bg-[#ffa033]/75" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-2 flex flex-1 items-center justify-between gap-1 rounded-[5px] bg-[#0f0e0d] px-2.5 py-2">
      <div className="flex flex-col gap-2">
        <span className="size-4 rounded-[4px] bg-[#f07e11]" />
        <span className="size-4 rounded-[4px] border border-white/20 bg-white/[0.08]" />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-1">
        <span className="h-px w-full border-t border-dashed border-white/30" />
        <span className="h-px w-full border-t border-dashed border-[#ffa033]/70" />
      </div>
      <span className="size-5 rounded-[5px] border border-white/25 bg-white/[0.12]" />
      <span className="h-px w-3 border-t border-dashed border-[#ffa033]/75" />
      <span className="size-4 rounded-[4px] border border-[#ffa033]/65 bg-white/[0.06]" />
    </div>
  );
}

export default function FeaturedWorks() {
  const [activeCategory, setActiveCategory] = useState<Category>("Featured");
  const [query, setQuery] = useState("");

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeCategory === "Featured"
          ? project.featured
          : project.categories.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.skills.some((s) => s.toLowerCase().includes(q)) ||
        project.categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, query]);

  return (
    <section
      id="work"
      aria-label="Featured works"
      className={`${spaceGrotesk.className} overflow-x-clip bg-background text-[#141311]`}
    >
      <div className="mx-auto w-full max-w-[976px] px-6 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-0">
        {/* Header row */}
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-[1.95rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#141311] sm:text-[2.6rem]">
              featured works.
            </h2>
            <p className="mt-2.5 max-w-[54ch] text-[13.5px] leading-relaxed text-[#4a4843] sm:text-[15px]">
              see some of our works where we told claude to “
              <span
                data-cursor-select="work"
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
                <span className="relative z-10">make no mistakes</span>
              </span>
              <span className="-ml-0.5">”.</span>
            </p>
          </div>

          {/* Search + category filter pills (right-aligned on desktop) */}
          <div className="flex flex-col gap-3 sm:items-end">
            <label className="relative block w-full sm:w-[270px]">
              <span className="sr-only">Search works by skills</span>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#71717a]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by skills"
                className="w-full rounded-[12px] border border-black/[0.08] bg-white py-2.5 pl-10 pr-3.5 text-[12.5px] text-[#141311] shadow-[0_1px_4px_rgba(0,0,0,0.03)] outline-none placeholder:text-[#71717a] focus:border-[#cc540e]/50"
              />
            </label>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap gap-1.5 sm:justify-end"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-[9px] border px-3 py-1.5 text-[11.5px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc540e] ${
                      isActive
                        ? "border-black/[0.12] bg-[#f4f1ec] font-medium text-[#141311] shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]"
                        : "border-black/[0.08] bg-white text-[#5e5c57] hover:border-black/[0.16] hover:text-[#141311]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-column horizontal project cards */}
        {filteredProjects.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col gap-4 rounded-[20px] border border-black/[0.08] bg-white p-3.5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)] sm:flex-row sm:items-stretch"
              >
                {/* Brand-orange framed mini product preview */}
                <div
                  className="relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden rounded-[13px] p-3 sm:aspect-square sm:w-[44%]"
                  style={{
                    background:
                      "linear-gradient(180deg, #ffa033 0%, #f07e11 38%, #d4550b 72%, #b03a05 100%)",
                  }}
                >
                  <div className="flex h-full max-h-[138px] w-full flex-col rounded-[9px] border border-white/15 bg-[#1c1410]/85 p-2 shadow-[0_12px_26px_rgba(0,0,0,0.28)]">
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-[2px]">
                          <Image
                            src="/logo.svg"
                            alt=""
                            width={48}
                            height={10}
                            className="h-[7px] w-auto max-w-none"
                          />
                        </span>
                        <span className="truncate text-[8.5px] font-medium text-white/90">
                          {project.title}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/20 px-1.5 py-[1px] text-[6.5px] text-white/70">
                        live
                      </span>
                    </div>
                    <MiniPreview variant={project.variant} />
                  </div>
                </div>

                {/* Details column */}
                <div className="flex min-w-0 flex-1 flex-col justify-between px-1 pb-1 sm:py-1 sm:pr-1.5">
                  <div>
                    <h3 className="text-[1.1rem] font-semibold tracking-[-0.025em] text-[#141311]">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-[12px] leading-relaxed text-[#5e5c57]">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-[#f4f4f5] px-2 py-0.5 text-[10px] font-medium text-[#3f3f46]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center">
                    <span
                      aria-label={`${project.title} web build`}
                      className="inline-flex size-6 items-center justify-center rounded-full text-[#3f3f46]"
                    >
                      <svg
                        aria-hidden="true"
                        className="size-[16px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3 12h18" />
                        <path d="M12 3a14 14 0 0 1 0 18" />
                        <path d="M12 3a14 14 0 0 0 0 18" />
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-[20px] border border-black/[0.08] bg-white px-6 py-12 text-center shadow-[0_2px_6px_rgba(0,0,0,0.03)]">
            <p className="text-[13.5px] text-[#5e5c57]">
              No projects match “{query}” in {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("Featured");
              }}
              className="mt-3 rounded-[9px] border border-black/[0.1] bg-[#f4f1ec] px-3.5 py-1.5 text-[12px] font-medium text-[#141311] hover:border-black/[0.2]"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
