"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

type AppItem = {
  id: string;
  label: string;
  icon: ReactNode;
};

const APPS: AppItem[] = [
  {
    id: "openai",
    label: "OpenAI",
    icon: (
      <svg aria-hidden="true" className="size-[19px] text-[#111]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.52 2.9 5.98 5.98 0 0 0 4.5 2.01 6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.74-7.07Zm-9.02 12.61a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.79.79 0 0 0 .39-.68v-6.74l2.02 1.17c.02.01.03.03.04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.87Zm16.6 3.86L13.1 8.36l2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.67Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.79.79 0 0 0-.39.68l-.01 6.72Zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
      </svg>
    ),
  },
  {
    id: "react",
    label: "React",
    icon: (
      <svg aria-hidden="true" className="size-[20px] text-[#087ea4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: "nextjs",
    label: "Next.js",
    icon: (
      <span className="font-sans text-[8.5px] font-bold tracking-[-0.03em] text-[#111]">
        NEXT<span className="text-[5.5px] opacity-75">.js</span>
      </span>
    ),
  },
  {
    id: "vercel",
    label: "Vercel",
    icon: (
      <svg aria-hidden="true" className="size-[15px] text-[#111]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3 22 20H2L12 3Z" />
      </svg>
    ),
  },
  {
    id: "typescript",
    label: "TypeScript",
    icon: (
      <span className="flex size-[20px] items-end justify-end rounded-[3px] bg-[#3178c6] p-[2px] font-sans text-[8px] font-extrabold leading-none text-white">
        TS
      </span>
    ),
  },
  {
    id: "supabase",
    label: "Supabase",
    icon: (
      <svg aria-hidden="true" className="size-[18px]" viewBox="0 0 24 24" fill="none">
        <path d="M13.5 21.5c-.5.6-1.5.2-1.5-.6v-7.4h7.3c1 0 1.5 1.1.9 1.8l-6.7 6.2Z" fill="#3ecf8e" />
        <path d="M10.5 2.5c.5-.6 1.5-.2 1.5.6v7.4H4.7c-1 0-1.5-1.1-.9-1.8l6.7-6.2Z" fill="#24b47e" />
      </svg>
    ),
  },
  {
    id: "claude",
    label: "Claude",
    icon: (
      <svg aria-hidden="true" className="size-[18px] text-[#cc540e]" viewBox="0 0 24 24" fill="currentColor">
        <path d="m12 2.2 1.7 6.3 5.2-3.9-2.8 5.9 6.5.9-5.9 2.8 3.9 5.2-6.3-1.7L12 22l-2.3-4.3-6.3 1.7 3.9-5.2-5.9-2.8 6.5-.9L5.1 4.6l5.2 3.9L12 2.2Z" />
      </svg>
    ),
  },
  {
    id: "github",
    label: "GitHub",
    icon: (
      <svg aria-hidden="true" className="size-[18px] text-[#111]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.11 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
      </svg>
    ),
  },
  {
    id: "docker",
    label: "Docker",
    icon: (
      <svg aria-hidden="true" className="size-[20px] text-[#2496ed]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13 7h2.2v2.1H13V7Zm-2.8 0h2.2v2.1h-2.2V7Zm-2.8 0h2.2v2.1H7.4V7Zm2.8 2.6h2.2v2.1h-2.2V9.6Zm-2.8 0h2.2v2.1H7.4V9.6Zm-2.8 0h2.2v2.1H4.6V9.6Zm8.4 0h2.2v2.1H13V9.6Zm-2.8-5.2h2.2v2.1h-2.2V4.4Zm11.3 7.6c-.5-.4-1.6-.5-2.5-.3-.1-.9-.6-1.7-1.5-2.3l-.5-.3-.3.5c-.4.7-.5 1.9-.1 2.7.2.4.5.7.9.9H2.5l-.1.6c-.1 1.3.1 2.6.6 3.7.8 1.6 2.3 2.6 4.7 2.6 4.5 0 8.2-2 10-6.2.8 0 2.5 0 3.4-1.6l.2-.4-.3-.2Z" />
      </svg>
    ),
  },
  {
    id: "tailwind",
    label: "Tailwind CSS",
    icon: (
      <svg aria-hidden="true" className="size-[20px] text-[#06b6d4]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
      </svg>
    ),
  },
  {
    id: "stripe",
    label: "Stripe",
    icon: (
      <span className="font-sans text-[15px] font-extrabold leading-none text-[#635bff]">
        S
      </span>
    ),
  },
  {
    id: "aws",
    label: "AWS",
    icon: (
      <svg aria-hidden="true" className="size-[22px]" viewBox="0 0 32 24" fill="none">
        <text x="16" y="13" textAnchor="middle" fill="#141311" fontSize="10" fontWeight="700" fontFamily="system-ui, sans-serif">
          aws
        </text>
        <path d="M7 16.5c4.5 3 13 3 17.5 0" stroke="#f07e11" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "expo",
    label: "Expo",
    icon: (
      <span className="inline-flex items-center gap-0.5 font-sans text-[8px] font-bold text-[#111]">
        <svg aria-hidden="true" className="size-2.5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 4 3 20h3.6l5.4-9.8L17.4 20H21L12 4Z" />
        </svg>
        Expo
      </span>
    ),
  },
  {
    id: "gemini",
    label: "Gemini",
    icon: (
      <svg aria-hidden="true" className="size-[18px] text-[#4285f4]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10Z" />
      </svg>
    ),
  },
];

// Fixed calm positions — zero bouncing
const SLOTS = [
  "left-[4%] top-[12px]",
  "left-[30%] top-[2px]",
  "left-[56%] top-[14px]",
  "right-[2%] top-[4px]",
  "left-[0%] top-[60px]",
  "left-[26%] top-[68px]",
  "left-[52%] top-[58px]",
  "right-[2%] top-[66px]",
];

export default function AiAppsCard() {
  const [slotAppIndices, setSlotAppIndices] = useState<number[]>(() => [
    0, 1, 2, 3, 4, 5, 6, 7,
  ]);
  const [fadingSlots, setFadingSlots] = useState<number[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    let swapTimer = 0;

    const interval = window.setInterval(() => {
      // Pick 1 random slot (occasionally 2) so only a couple change at a time
      const howMany = Math.random() < 0.3 ? 2 : 1;
      const chosen: number[] = [];
      while (chosen.length < howMany) {
        const idx = Math.floor(Math.random() * SLOTS.length);
        if (!chosen.includes(idx)) chosen.push(idx);
      }

      setFadingSlots(chosen);

      swapTimer = window.setTimeout(() => {
        setSlotAppIndices((prev) => {
          const next = [...prev];
          for (const slotIdx of chosen) {
            const used = new Set(next);
            const candidates = APPS.map((_, i) => i).filter(
              (i) => !used.has(i),
            );
            if (candidates.length > 0) {
              next[slotIdx] =
                candidates[Math.floor(Math.random() * candidates.length)];
            }
          }
          return next;
        });
        setFadingSlots([]);
      }, 420);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
    };
  }, []);

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-black/[0.08] bg-white p-4 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)] sm:p-5">
      {/* Calm stationary tile collage — individual tiles slowly cross-fade to random apps */}
      <div className="relative flex min-h-[104px] flex-1 items-center justify-center py-1">
        <div className="relative h-[108px] w-full max-w-[196px]">
          {SLOTS.map((pos, slotIdx) => {
            const app = APPS[slotAppIndices[slotIdx]];
            const isFading = fadingSlots.includes(slotIdx);
            return (
              <div
                key={slotIdx}
                title={app.label}
                className={`absolute flex size-9 items-center justify-center rounded-[11px] border border-black/[0.07] bg-white shadow-[0_6px_16px_rgba(0,0,0,0.06)] transition-all duration-[420ms] ease-out ${pos} ${
                  isFading ? "scale-90 opacity-0" : "scale-100 opacity-100"
                }`}
              >
                {app.icon}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3">
        <h2 className="text-[1rem] font-semibold leading-snug tracking-[-0.025em] text-[#141311]">
          AI-Powered Applications
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-[#5e5c57]">
          Custom copilots, RAG assistants, and smart agents wired straight into
          your product and data.
        </p>
      </div>
    </article>
  );
}
