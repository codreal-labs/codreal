"use client";

import { useEffect, useRef } from "react";

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export default function ScrollCursor() {
  const cursorRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const setServicesProgress = (p: number) => {
      const target = document.querySelector<HTMLElement>(
        '[data-cursor-select="services"]',
      );
      if (!target) return;
      target.style.setProperty("--srv-sel-progress", p.toFixed(4));
      target.dataset.selected = p > 0.02 ? "true" : "false";
    };

    if (reduced) {
      setServicesProgress(1);
      cursorEl.style.opacity = "0";
      return;
    }

    let rafId = 0;
    let currentX = -100;
    let currentY = -100;
    let currentOpacity = 0;
    let initialized = false;

    const tick = () => {
      const heroEl = document.querySelector<HTMLElement>(
        '[data-cursor-anchor="hero"]',
      );
      const servicesEl = document.querySelector<HTMLElement>(
        '[data-cursor-select="services"]',
      );

      const scrollY = window.scrollY;
      const scrolled = scrollY > 10;
      document.documentElement.classList.toggle(
        "codreal-cursor-scrolled",
        scrolled,
      );

      if (!scrolled || !heroEl || !servicesEl) {
        if (heroEl) {
          const hr = heroEl.getBoundingClientRect();
          currentX = hr.right + 2;
          currentY = hr.top + hr.height * 0.62;
          initialized = true;
        }
        currentOpacity = 0;
        cursorEl.style.opacity = "0";
        cursorEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        setServicesProgress(0);
        rafId = requestAnimationFrame(tick);
        return;
      }

      const heroRect = heroEl.getBoundingClientRect();
      const srvRect = servicesEl.getBoundingClientRect();
      const vh = window.innerHeight;

      // Phase 1: Travel from Hero "real" corner down to left edge of Services target phrase
      const travelEnd = vh * 0.78;
      const selectEnd = vh * 0.42;

      // Progress of traveling from hero -> services start edge
      const heroStartY = heroRect.top + heroRect.height * 0.62;
      const heroStartX = heroRect.right + 2;

      // Progress of selecting across the Services phrase
      const selProgress = clamp01(
        (travelEnd - srvRect.top) / Math.max(120, travelEnd - selectEnd),
      );
      setServicesProgress(selProgress);

      let targetX: number;
      let targetY: number;
      let targetOpacity = 1;

      if (srvRect.top > travelEnd) {
        // Traveling down from hero toward the Services phrase
        const totalDist = Math.max(
          1,
          srvRect.top + scrollY - (heroRect.top + scrollY) - travelEnd,
        );
        const travelT = clamp01(
          1 - (srvRect.top - travelEnd) / Math.max(180, totalDist),
        );
        // Smooth ease-in-out curve
        const easedT =
          travelT < 0.5
            ? 2 * travelT * travelT
            : 1 - Math.pow(-2 * travelT + 2, 2) / 2;

        targetX = heroStartX + (srvRect.left - heroStartX) * easedT;
        targetY =
          heroStartY + (srvRect.top + srvRect.height * 0.52 - heroStartY) * easedT;
      } else if (selProgress < 1) {
        // Sweeping left-to-right across the Services description phrase
        targetX = srvRect.left + srvRect.width * selProgress;
        targetY = srvRect.top + srvRect.height * 0.52;
      } else {
        // Parked neatly beside the selected Services phrase
        targetX = srvRect.right + 2;
        targetY = srvRect.top + srvRect.height * 0.62;
      }

      // Gently fade cursor out once the Services phrase scrolls off the top edge
      if (srvRect.bottom < 36) {
        targetOpacity = clamp01((srvRect.bottom + 40) / 76);
      }

      // Keep cursor horizontally clamped within viewport
      targetX = Math.max(8, Math.min(window.innerWidth - 28, targetX));

      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      } else {
        currentX += (targetX - currentX) * 0.18;
        currentY += (targetY - currentY) * 0.18;
      }

      currentOpacity += (targetOpacity - currentOpacity) * 0.22;

      cursorEl.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      cursorEl.style.opacity = currentOpacity.toFixed(3);

      rafId = requestAnimationFrame(tick);
    };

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
