"use client";

import Link from "next/link";
import { useState } from "react";

export default function NotFoundExperience() {
  const [isWindowLit, setIsWindowLit] = useState(true);

  return (
    <section className="mx-auto flex w-full max-w-[976px] flex-1 flex-col items-center justify-center px-5 py-14 text-center sm:px-8 sm:py-16 lg:px-0">
      <p className="text-[10px] font-medium tracking-[0.18em] text-[#77736c]">
        CODREAL / LOST ROUTE
      </p>

      <div className="relative mt-5">
        <h1
          aria-label="404"
          className="text-[clamp(8rem,32vw,15rem)] font-medium leading-[0.85] tracking-[-0.09em] text-[#171815]"
        >
          404
        </h1>
        <button
          type="button"
          aria-label={
            isWindowLit ? "Turn off the studio window" : "Light the studio window"
          }
          aria-pressed={isWindowLit}
          data-lit={isWindowLit}
          onClick={() => setIsWindowLit((lit) => !lit)}
          className="not-found-window absolute left-1/2 top-[5%] flex size-[clamp(42px,10vw,62px)] -translate-x-1/2 items-center justify-center rounded-[9px] border border-white/80 bg-white p-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
        >
          <svg viewBox="0 0 64 64" className="size-full" aria-hidden="true">
            <rect
              x="7"
              y="7"
              width="50"
              height="50"
              rx="4"
              fill={isWindowLit ? "#f07e11" : "#92968f"}
              className="transition-colors duration-300"
            />
            <path
              d="M32 9v46M9 32h46"
              fill="none"
              stroke={isWindowLit ? "#fff1df" : "#dedfd9"}
              strokeWidth="3"
              className="transition-colors duration-300"
            />
          </svg>
        </button>
      </div>

      <div className="mt-9 flex max-w-[480px] flex-col items-center">
        <h2 className="text-[clamp(1.8rem,5vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.045em] text-[#171815]">
          This page missed its stop.
        </h2>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-[9px] border border-[#e5e2dc] px-5 text-[10px] font-medium tracking-[0.1em] text-[#171815] transition-colors hover:border-[#c9c5bd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
        >
          BACK TO THE STUDIO
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-3.5"
            fill="none"
          >
            <path
              d="M2.5 8h10m-4-4 4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
