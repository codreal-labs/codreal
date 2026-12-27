"use client";

import { useEffect, useRef } from "react";

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

type SectionKey = "hero" | "services";

export default function ScrollCursor() {
  const cursorRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const applyProgress = (key: SectionKey, p: number) => {
      const el = document.querySelector<HTMLElement>(
        `[data-cursor-select="${key}"]`,
      );
      if (!el) return;
      const clamped = clamp01(p);
      el.style.setProperty("--sel-progress", clamped.toFixed(4));
      el.dataset.selected = clamped > 0.03 ? "true" : "false";

      // Also apply directly so selection fill and edge bars stay in sync across all browsers/HMR
      if (key === "hero") {
        const fill = el.querySelector<HTMLElement>(".codreal-hero-selection");
        const right = el.querySelector<HTMLElement>(".codreal-hero-selection-edge");
        const left = el.querySelector<HTMLElement>(".codreal-hero-selection-left");
        if (document.documentElement.classList.contains("codreal-cursor-scrolled")) {
          if (fill) {
            fill.style.transform = `scaleX(${clamped.toFixed(4)})`;
            fill.style.opacity = Math.min(1, clamped * 1.4).toFixed(3);
          }
          if (right) {
            right.style.left = `${(clamped * 100).toFixed(2)}%`;
            right.style.opacity = clamped > 0.03 ? "1" : "0";
          }
          if (left) {
            left.style.opacity = clamped > 0.03 ? "1" : "0";
          }
        }
      } else {
        const fill = el.querySelector<HTMLElement>(".codreal-scroll-selection-fill");
        const left = el.querySelector<HTMLElement>(".codreal-scroll-selection-left");
        const right = el.querySelector<HTMLElement>(".codreal-scroll-selection-right");
        if (fill) {
          fill.style.transform = `scaleX(${clamped.toFixed(4)})`;
          fill.style.opacity = Math.min(1, clamped * 1.4).toFixed(3);
        }
        if (left) {
          left.style.left = "0%";
          left.style.opacity = clamped > 0.03 ? "1" : "0";
        }
        if (right) {
          right.style.left = `${(clamped * 100).toFixed(2)}%`;
          right.style.opacity = clamped > 0.03 ? "1" : "0";
        }
      }
    };

    if (reduced) {
      applyProgress("hero", 1);
      applyProgress("services", 1);
      cursorEl.style.opacity = "0";
      return;
    }

    let rafId = 0;
    let hasScrolled = window.scrollY > 12;
    let initialized = false;

    const smoothed: Record<SectionKey, number> = {
      hero: 1,
      services: 0,
    };

    let currentX = 0;
    let currentY = 0;
    let currentOpacity = 0;

    const tick = () => {
      const heroEl = document.querySelector<HTMLElement>(
        '[data-cursor-select="hero"]',
      );
      const servicesEl = document.querySelector<HTMLElement>(
        '[data-cursor-select="services"]',
      );

      const scrollY = window.scrollY;
      if (scrollY > 12 && !hasScrolled) {
        hasScrolled = true;
        document.documentElement.classList.add("codreal-cursor-scrolled");
      }

      if (!hasScrolled || !heroEl) {
        if (heroEl) {
          const hr = heroEl.getBoundingClientRect();
          currentX = hr.right + 2;
          currentY = hr.top + hr.height * 0.62;
          initialized = true;
        }
        cursorEl.style.opacity = "0";
        rafId = requestAnimationFrame(tick);
        return;
      }

      const vh = window.innerHeight;
      // Height limit: keep the traveling cursor parked cleanly inside this vertical viewport band
      const minY = Math.round(vh * 0.18);
      const maxY = Math.round(vh * 0.78);
      const enterY = vh * 0.76;
      const lockY = vh * 0.44;
      const span = Math.max(120, enterY - lockY);

      const heroRect = heroEl.getBoundingClientRect();
      const srvRect = servicesEl?.getBoundingClientRect() ?? null;

      // 1. Hero "real": selected at top, smoothly unselects quickly as user scrolls down (12px..160px)
      const heroTarget = clamp01(1 - (scrollY - 12) / 148);

      // 2. Services phrase: smoothly selects in its viewport band
      const srvTarget = srvRect ? clamp01((enterY - srvRect.top) / span) : 0;

      // Smoothly damp every selection progress so highlight/unhighlight feels fluid
      const easeP = 0.14;
      const targets: Record<SectionKey, number> = {
        hero: heroTarget,
        services: srvTarget,
      };

      (Object.keys(targets) as SectionKey[]).forEach((key) => {
        const diff = targets[key] - smoothed[key];
        smoothed[key] =
          Math.abs(diff) < 0.002 ? targets[key] : smoothed[key] + diff * easeP;
        applyProgress(key, smoothed[key]);
      });

      // Determine active target for the single calm cursor
      let activeRect: DOMRect = heroRect;
      let activeP = smoothed.hero;
      let targetOpacity = 1;

      if (srvRect && (srvTarget > 0.01 || heroTarget <= 0.05)) {
        activeRect = srvRect;
        activeP = smoothed.services;
        // Fade cleanly out once Services scrolls off the top of the viewport
        if (srvRect.bottom < minY) {
          targetOpacity = clamp01(
            (srvRect.bottom - 20) / Math.max(40, minY - 20),
          );
        } else if (srvRect.top > enterY && heroTarget <= 0.05) {
          targetOpacity = 0.9;
        }
      }

      // Compute parked cursor coordinates clamped strictly within the viewport height limit
      // Subtract (4, 5) so the dart tip (M4.1 5.6 in 24x24 viewBox) sits pixel-locked on the orange edge bar
      const rawX =
        activeP > 0.02 && activeP < 0.98
          ? activeRect.left + activeRect.width * activeP - 4
          : activeP >= 0.98
            ? activeRect.right - 1
            : activeRect.left - 4;

      const rawY =
        activeP >= 0.98
          ? activeRect.top + activeRect.height * 0.62 - 5
          : activeRect.top + activeRect.height * 0.56 - 5;

      const targetX = clamp(rawX, 12, window.innerWidth - 28);
      const targetY = clamp(rawY, minY, maxY);

      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        currentOpacity = targetOpacity;
        initialized = true;
      } else {
        const dx = targetX - currentX;
        const dy = targetY - currentY;
        // Deadzone stops subpixel creep so cursor stays completely still when parked
        currentX = Math.abs(dx) < 0.35 ? targetX : currentX + dx * 0.14;
        currentY = Math.abs(dy) < 0.35 ? targetY : currentY + dy * 0.14;

        const dop = targetOpacity - currentOpacity;
        currentOpacity =
          Math.abs(dop) < 0.005 ? targetOpacity : currentOpacity + dop * 0.18;
      }

      cursorEl.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      cursorEl.style.opacity = currentOpacity.toFixed(3);

      rafId = requestAnimationFrame(tick);
    };

    if (hasScrolled) {
      document.documentElement.classList.add("codreal-cursor-scrolled");
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("codreal-cursor-scrolled");
    };
  }, []);

  return (
    <svg
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 size-[18px] opacity-0 will-change-transform sm:size-[24px]"
      viewBox="0 0 24 24"
      style={{
        filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.22))",
      }}
    >
      <path
        d="M4.1 5.6Q3.4 3.4 5.6 4.1L19.6 9.6Q21.2 10.2 19.5 10.8L13.4 12.6Q12.6 12.6 12.6 13.4L10.8 19.5Q10.2 21.2 9.6 19.6Z"
        fill="#71717a"
        stroke="#ffffff"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}
