"use client";

import { useEffect, useRef, useState } from "react";

export default function ConversionCard() {
  const cardRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  // Phase: "intro-scattered" -> "ordered" -> "await-click" (loops between "ordered" and "await-click" on click)
  const [phase, setPhase] = useState<
    "intro-scattered" | "ordered" | "await-click"
  >("intro-scattered");

  const ordered = phase === "ordered";
  const showButton = phase === "await-click";

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      setPhase("ordered");
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    if (phase === "intro-scattered") {
      // Auto-fix right after user arrives at Services
      const id = window.setTimeout(() => setPhase("ordered"), 700);
      return () => window.clearTimeout(id);
    }

    if (phase === "ordered") {
      // Later scatter/blur and show "Click here" button
      const id = window.setTimeout(() => setPhase("await-click"), 2800);
      return () => window.clearTimeout(id);
    }
  }, [hasEntered, phase]);

  const ease = "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <article
      ref={cardRef}
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-black/[0.08] bg-white p-5 shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)]"
    >
      {/* Miniature website that starts sharp/ordered, blurs behind "Click here", and snaps back on click */}
      <div className="relative flex min-h-[126px] flex-1 items-center justify-center py-2">
        <div className="relative h-[126px] w-full max-w-[208px]">
          {/* Only the UI boxes — no outer browser frame or dots */}
          <div
            aria-hidden="true"
            className={`pointer-events-none relative h-full w-full ${ease}`}
            style={{
              filter: ordered ? "blur(0px)" : "blur(4px)",
              opacity: ordered ? 1 : 0.72,
            }}
          >
            {/* 1. Navbar row */}
            <div
              className={`absolute left-0 right-0 top-1.5 flex items-center justify-between ${ease}`}
              style={{
                transform: ordered
                  ? "translate(0px, 0px) rotate(0deg)"
                  : "translate(-8px, 6px) rotate(-6deg)",
              }}
            >
              <span className="h-2 w-7 rounded-[2px] bg-[#27272a]" />
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-4.5 rounded-full bg-black/15" />
                <span className="h-1.5 w-4.5 rounded-full bg-black/15" />
                <span className="h-1.5 w-4.5 rounded-full bg-black/15" />
              </div>
            </div>

            {/* 2. Hero headline block */}
            <div
              className={`absolute left-0 top-[34px] flex flex-col gap-1.5 ${ease}`}
              style={{
                transform: ordered
                  ? "translate(0px, 0px) rotate(0deg)"
                  : "translate(18px, 24px) rotate(10deg)",
              }}
            >
              <span className="h-2.5 w-[100px] rounded-[3px] bg-[#141311]" />
              <span className="h-2.5 w-[74px] rounded-[3px] bg-[#27272a]" />
            </div>

            {/* 3. Subcopy lines */}
            <div
              className={`absolute left-0 top-[66px] flex flex-col gap-1.5 ${ease}`}
              style={{
                transform: ordered
                  ? "translate(0px, 0px) rotate(0deg)"
                  : "translate(-12px, 20px) rotate(-10deg)",
              }}
            >
              <span className="h-1.5 w-[90px] rounded-full bg-[#a1a1aa]" />
              <span className="h-1.5 w-[68px] rounded-full bg-[#d4d4d8]" />
            </div>

            {/* 4. Signature orange brand CTA button */}
            <span
              className={`absolute left-0 top-[90px] h-4.5 w-[60px] rounded-[5px] ${ease}`}
              style={{
                background:
                  "linear-gradient(180deg, #ffa033 0%, #f07e11 40%, #d4550b 100%)",
                transform: ordered
                  ? "translate(0px, 0px) rotate(0deg)"
                  : "translate(58px, -40px) rotate(-14deg)",
              }}
            />

            {/* 5. Secondary preview card on right */}
            <div
              className={`absolute right-0 top-[34px] flex h-[74px] w-[74px] flex-col justify-between rounded-[9px] border border-black/[0.08] bg-white p-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] ${ease}`}
              style={{
                transform: ordered
                  ? "translate(0px, 0px) rotate(0deg)"
                  : "translate(-32px, -12px) rotate(12deg)",
              }}
            >
              <span className="h-8 w-full rounded-[4px] bg-[#f4f1ec]" />
              <div className="flex flex-col gap-1">
                <span className="h-1.5 w-full rounded-full bg-[#27272a]/25" />
                <span className="h-1.5 w-2/3 rounded-full bg-[#cc540e]/45" />
              </div>
            </div>
          </div>

          {/* Sharp "Click here" button overlay shown after the first auto-fix */}
          <div
            className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-500 ${
              showButton ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <button
              type="button"
              onClick={() => setPhase("ordered")}
              tabIndex={showButton ? 0 : -1}
              className="inline-flex items-center justify-center rounded-full bg-[#141311] px-4 py-1.5 text-[11.5px] font-semibold tracking-[-0.01em] text-white shadow-[0_8px_22px_rgba(20,19,17,0.22)] transition-transform duration-200 hover:bg-[#cc540e] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cc540e]"
            >
              Click here
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-3">
        <h2 className="text-[1rem] font-semibold leading-snug tracking-[-0.025em] text-[#141311]">
          Conversion Focused Websites
        </h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-[#5e5c57]">
          Clear, fast websites that lead visitors to the step that matters to
          your business.
        </p>
      </div>
    </article>
  );
}
