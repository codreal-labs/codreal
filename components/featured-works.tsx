"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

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
  previewImage?: string;
  previewAspectRatio?: string;
  repositoryUrl: string;
  liveUrl?: string;
};

const PROJECTS: Project[] = [
  {
    id: "talefoot",
    title: "Talefoot",
    description:
      "Location-based community storytelling with interactive walking trails, audio checkpoints, subtitles, and trail creation.",
    categories: ["Web", "AI", "UI/UX"],
    featured: true,
    skills: ["Next.js", "Convex", "Maps", "Audio", "TypeScript"],
    variant: "storefront",
    previewImage: "/talefoot.png",
    previewAspectRatio: "1351 / 651",
    repositoryUrl: "https://github.com/waqas60/talefoot",
    liveUrl: "https://talefoot.vercel.app",
  },
  {
    id: "marksmith",
    title: "Marksmith",
    description:
      "AI-assisted handwritten work review that checks solutions step by step and explains where an answer goes wrong.",
    categories: ["AI", "Web", "UI/UX"],
    featured: true,
    skills: ["React", "TypeScript", "Gemini", "Math", "AI"],
    variant: "agent",
    previewImage: "/marksmith.png",
    previewAspectRatio: "1351 / 648",
    repositoryUrl: "https://github.com/waqas60/marksmith",
    liveUrl: "https://marksmith-phi.vercel.app",
  },
  {
    id: "intentframe",
    title: "IntentFrame",
    description:
      "Website audit tool that captures desktop and mobile views, finds usability issues, and suggests focused improvements.",
    categories: ["AI", "Web", "UI/UX"],
    featured: true,
    skills: ["Next.js", "React", "Convex", "Firecrawl", "Gemini"],
    variant: "dashboard",
    previewImage: "/intentframe.png",
    previewAspectRatio: "1351 / 652",
    repositoryUrl: "https://github.com/waqas60/intentframe",
    liveUrl: "https://intentframe.vercel.app",
  },
  {
    id: "flowpin",
    title: "FlowPin",
    description:
      "Human-approved feature-flag cleanup that maps dependencies, validates proposed edits, and opens reviewable pull requests.",
    categories: ["Automation", "SaaS", "AI"],
    featured: true,
    skills: ["TypeScript", "GitHub", "Flagsmith", "Groq", "PostgreSQL"],
    variant: "pipeline",
    previewImage: "/flowpind.png",
    previewAspectRatio: "1352 / 648",
    repositoryUrl: "https://github.com/waqas60/flowpin",
    liveUrl: "https://flowpin-opal.vercel.app",
  },
  {
    id: "hear-ur-bias",
    title: "Hear Ur Bias",
    description:
      "Writing and speech feedback for spotting biased language, toxicity, sentiment, and opportunities to communicate more clearly.",
    categories: ["AI", "Web"],
    featured: true,
    skills: ["React", "Vite", "FastAPI", "NLP", "Firebase"],
    variant: "agent",
    previewImage: "/hear-ur-bias.png",
    previewAspectRatio: "1319 / 845",
    repositoryUrl: "https://github.com/waqas60/hear-ur-bias",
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
  const [showAll, setShowAll] = useState(false);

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
  const visibleProjects =
    activeCategory === "Featured" && !query.trim()
      ? showAll
        ? filteredProjects
        : filteredProjects.slice(0, 4)
      : filteredProjects;
  const hiddenProjectCount =
    activeCategory === "Featured" && !query.trim()
      ? Math.max(filteredProjects.length - visibleProjects.length, 0)
      : 0;
  const moreLabel =
    hiddenProjectCount >= 15
      ? "And 15+ more"
      : `And ${hiddenProjectCount} more`;

  return (
    <section
      id="work"
      aria-label="Featured works"
      className="overflow-x-clip bg-background text-[#141311]"
    >
      <div className="mx-auto w-full max-w-[976px] px-6 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:px-0">
        {/* Header row */}
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-[1.95rem] font-medium leading-[0.98] tracking-[-0.04em] text-[#141311] sm:text-[2.6rem]">
              featured works
            </h2>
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
          <>
          <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col gap-4 rounded-[20px] border border-black/[0.08] bg-white p-3.5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)] sm:flex-row sm:items-stretch"
              >
                {/* Brand-orange framed mini product preview */}
                <div
                  className="relative flex aspect-[16/10] w-full shrink-0 self-start items-center justify-center overflow-hidden rounded-[13px] border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] sm:w-[44%]"
                  style={{
                    background:
                      "linear-gradient(145deg, #ff9800 0%, #f45c05 54%, #a90808 100%)",
                  }}
                >
                  {project.previewImage ? (
                    <div
                      className="absolute left-[5%] top-1/2 w-[90%] -translate-y-1/2 overflow-hidden rounded-[9px] border border-white/20 bg-[#201713] shadow-[0_8px_20px_rgba(25,10,5,0.28)]"
                      style={{
                        aspectRatio: project.previewAspectRatio ?? "16 / 10",
                      }}
                    >
                      <div className="absolute inset-1 overflow-hidden rounded-[5px]">
                        <Image
                          src={project.previewImage}
                          alt={`${project.title} product preview`}
                          fill
                          sizes="(max-width: 639px) calc(100vw - 112px), 18vw"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  ) : (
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
                          work
                        </span>
                      </div>
                      <MiniPreview variant={project.variant} />
                    </div>
                  )}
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
                    <Link
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex size-6 items-center justify-center rounded-full text-[#3f3f46] transition-colors hover:text-[#cc540e]"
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
                        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" />
                      </svg>
                    </Link>
                    {project.liveUrl && (
                      <Link
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-1 text-[11px] font-medium text-[#5e5c57] transition-colors hover:text-[#cc540e]"
                      >
                        Live project
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
          {activeCategory === "Featured" &&
            !query.trim() &&
            filteredProjects.length > 4 &&
            !showAll && (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="rounded-full border border-black/[0.08] bg-white px-5 py-2.5 text-[12px] font-medium text-[#141311] shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-colors hover:border-[#cc540e]/30 hover:text-[#cc540e]"
                >
                  {moreLabel}
                </button>
              </div>
            )}
          </>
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
