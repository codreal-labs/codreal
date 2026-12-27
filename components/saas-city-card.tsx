"use client";

import { useEffect, useRef } from "react";

const GRID_SIZE = 6;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;
const INITIAL_COUNT = 10;
const MAX_AUTO_BUILDINGS = 16;
const STAGGER_MS = 100;
const DROP_MS = 650;
const IDLE_MS = 3800;
const AUTO_MS = 1800;
const BACK_S = 1.65;

const NAMES = [
  "acme",
  "nova",
  "kite",
  "orbit",
  "pine",
  "lumen",
  "delta",
  "mint",
  "harbor",
  "quill",
  "atlas",
  "fern",
];

type Palette = {
  top: string;
  roofInset: string;
  left: string;
  right: string;
  edge: string;
  winLeft: string;
  winRight: string;
  hasGlow: boolean;
};

// Tasteful architectural model palettes: mostly ivory & charcoal, orange pops selectively
const PALETTES: Palette[] = [
  {
    top: "#ffffff",
    roofInset: "#ece8e2",
    left: "#f3f0eb",
    right: "#dfd9d0",
    edge: "#c8c0b4",
    winLeft: "rgba(39, 39, 42, 0.22)",
    winRight: "rgba(24, 24, 27, 0.34)",
    hasGlow: false,
  },
  {
    top: "#fdfcfb",
    roofInset: "#e8e3dc",
    left: "#eeebe6",
    right: "#d8d2c8",
    edge: "#bfb7aa",
    winLeft: "rgba(204, 84, 14, 0.42)",
    winRight: "rgba(176, 58, 5, 0.55)",
    hasGlow: false,
  },
  {
    top: "#ffa033",
    roofInset: "#d4550b",
    left: "#f07e11",
    right: "#b03a05",
    edge: "#8f3107",
    winLeft: "rgba(255, 255, 255, 0.58)",
    winRight: "rgba(255, 237, 213, 0.38)",
    hasGlow: false,
  },
];

type Building = {
  r: number;
  c: number;
  floors: number;
  name: string;
  paletteIndex: number;
  hasPenthouse: boolean;
  startTime: number;
  lift: number;
  staticPlaced: boolean;
};

type HitItem = {
  type: "building" | "tile";
  r: number;
  c: number;
  path: Path2D;
};

function easeOutBack(t: number): number {
  const c3 = BACK_S + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + BACK_S * Math.pow(t - 1, 2);
}

function clamp01(t: number): number {
  return Math.max(0, Math.min(1, t));
}

function pickPaletteIndex(stepIndex?: number): number {
  // Balanced ivory & Codreal brand orange towers only (no black buildings)
  if (stepIndex !== undefined) {
    const cycle = [2, 0, 1, 2, 0, 2, 1, 0, 2, 1];
    return cycle[stepIndex % cycle.length];
  }
  const roll = Math.random();
  if (roll < 0.35) return 0; // warm ivory
  if (roll < 0.62) return 1; // ivory w/ orange windows
  return 2; // exact book-a-meeting brand orange
}

export default function SaasCityCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const grid = new Map<string, Building>();
    let nameCursor = 0;
    let rafId = 0;
    let lastInteraction = performance.now();
    let lastAutoAdd = performance.now();
    let hoveredKey: string | null = null;
    let hoveredType: "building" | "tile" | null = null;
    let pointerX = 0;
    let pointerY = 0;
    let cssWidth = 0;
    let cssHeight = 0;
    let dpr = 1;
    let hitItems: HitItem[] = [];
    const timers: number[] = [];

    const keyOf = (r: number, c: number) => `${r},${c}`;

    const nextName = () => {
      const n = NAMES[nameCursor % NAMES.length];
      nameCursor += 1;
      return n;
    };

    const pickEmpty = (): [number, number] | null => {
      const empty: [number, number][] = [];
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          if (!grid.has(keyOf(r, c))) empty.push([r, c]);
        }
      }
      if (empty.length === 0) return null;
      return empty[Math.floor(Math.random() * empty.length)];
    };

    const makeBuilding = (
      r: number,
      c: number,
      now: number,
      staticPlaced: boolean,
      stepIndex?: number,
    ): Building => {
      const floors = 1.15 + Math.random() * 2.25;
      return {
        r,
        c,
        floors,
        name: nextName(),
        paletteIndex: pickPaletteIndex(stepIndex),
        hasPenthouse: floors > 2.2 && Math.random() < 0.55,
        startTime: now,
        lift: 0,
        staticPlaced,
      };
    };

    const clearCity = () => {
      grid.clear();
      hoveredKey = null;
      hoveredType = null;
    };

    const seedInitial = () => {
      if (reducedMotion) {
        for (let i = 0; i < INITIAL_COUNT; i++) {
          const spot = pickEmpty();
          if (!spot) break;
          const [r, c] = spot;
          grid.set(keyOf(r, c), makeBuilding(r, c, performance.now(), true, i));
        }
        return;
      }

      for (let i = 0; i < INITIAL_COUNT; i++) {
        const id = window.setTimeout(() => {
          const spot = pickEmpty();
          if (!spot) return;
          const [r, c] = spot;
          grid.set(keyOf(r, c), makeBuilding(r, c, performance.now(), false, i));
        }, i * STAGGER_MS);
        timers.push(id);
      }
    };

    const addCustomer = (r?: number, c?: number) => {
      lastInteraction = performance.now();
      lastAutoAdd = performance.now();

      if (grid.size >= TOTAL_TILES) {
        clearCity();
        return;
      }

      let targetR = r;
      let targetC = c;
      if (
        targetR === undefined ||
        targetC === undefined ||
        grid.has(keyOf(targetR, targetC))
      ) {
        const spot = pickEmpty();
        if (!spot) {
          clearCity();
          return;
        }
        [targetR, targetC] = spot;
      }

      grid.set(
        keyOf(targetR, targetC),
        makeBuilding(targetR, targetC, performance.now(), reducedMotion),
      );
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      cssWidth = rect.width;
      cssHeight = rect.height;
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawLabel = (text: string, x: number, y: number, accent: boolean) => {
      ctx.save();
      ctx.font =
        "500 10.5px ui-monospace, SFMono-Regular, Menlo, monospace";
      const metrics = ctx.measureText(text);
      const padX = 9;
      const w = metrics.width + padX * 2 + (accent ? 10 : 0);
      const h = 22;
      const rx = Math.max(6, Math.min(cssWidth - w - 6, x - w / 2));
      const ry = Math.max(6, y - h - 8);

      ctx.shadowColor = "rgba(0, 0, 0, 0.14)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;
      ctx.fillStyle = accent ? "#18181b" : "rgba(255, 255, 255, 0.96)";
      ctx.strokeStyle = accent
        ? "rgba(255, 255, 255, 0.12)"
        : "rgba(20, 19, 17, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(rx, ry, w, h, 999);
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.stroke();

      let textX = rx + w / 2;
      if (accent) {
        ctx.fillStyle = "#f07e11";
        ctx.beginPath();
        ctx.arc(rx + 11, ry + h / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
        textX = rx + w / 2 + 4.5;
      }

      ctx.fillStyle = accent ? "#ffffff" : "#27272a";
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";
      ctx.fillText(text, textX, ry + h / 2 + 0.5);
      ctx.restore();
    };

    const drawBox = (
      iso: (r: number, c: number) => [number, number],
      r0: number,
      c0: number,
      r1: number,
      c1: number,
      baseY: number,
      height: number,
      colors: { top: string; left: string; right: string; edge: string },
      strokeW = 0.65,
    ) => {
      const top = iso(r0, c0);
      const right = iso(r0, c1);
      const bottom = iso(r1, c1);
      const left = iso(r1, c0);

      // Left face
      const leftFace = new Path2D();
      leftFace.moveTo(left[0], left[1] - baseY - height);
      leftFace.lineTo(bottom[0], bottom[1] - baseY - height);
      leftFace.lineTo(bottom[0], bottom[1] - baseY);
      leftFace.lineTo(left[0], left[1] - baseY);
      leftFace.closePath();
      ctx.fillStyle = colors.left;
      ctx.strokeStyle = colors.edge;
      ctx.lineWidth = strokeW;
      ctx.fill(leftFace);
      ctx.stroke(leftFace);

      // Right face
      const rightFace = new Path2D();
      rightFace.moveTo(bottom[0], bottom[1] - baseY - height);
      rightFace.lineTo(right[0], right[1] - baseY - height);
      rightFace.lineTo(right[0], right[1] - baseY);
      rightFace.lineTo(bottom[0], bottom[1] - baseY);
      rightFace.closePath();
      ctx.fillStyle = colors.right;
      ctx.fill(rightFace);
      ctx.stroke(rightFace);

      // Top face
      const topFace = new Path2D();
      topFace.moveTo(top[0], top[1] - baseY - height);
      topFace.lineTo(right[0], right[1] - baseY - height);
      topFace.lineTo(bottom[0], bottom[1] - baseY - height);
      topFace.lineTo(left[0], left[1] - baseY - height);
      topFace.closePath();
      ctx.fillStyle = colors.top;
      ctx.fill(topFace);
      ctx.stroke(topFace);

      return { top, right, bottom, left, leftFace, rightFace, topFace };
    };

    const render = (now: number) => {
      const rect = canvas.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        (Math.abs(rect.width - cssWidth) > 1 ||
          Math.abs(rect.height - cssHeight) > 1 ||
          canvas.width === 0)
      ) {
        resize();
      }
      if (cssWidth === 0 || cssHeight === 0) {
        rafId = requestAnimationFrame(render);
        return;
      }

      if (
        !reducedMotion &&
        grid.size < MAX_AUTO_BUILDINGS &&
        now - lastInteraction >= IDLE_MS &&
        now - lastAutoAdd >= AUTO_MS
      ) {
        const spot = pickEmpty();
        if (spot) {
          const [r, c] = spot;
          grid.set(keyOf(r, c), makeBuilding(r, c, now, false));
        }
        lastAutoAdd = now;
      }

      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const hw = cssWidth / 14.2;
      const hh = hw / 2;
      const originX = cssWidth / 2;
      // Slightly lower so hover tooltip never clips at the top edge
      const originY = cssHeight * 0.27;
      const slabDepth = hw * 0.16;
      const floorUnit = hh * 1.18;
      const footprint = 0.7;

      const iso = (r: number, c: number): [number, number] => [
        originX + (c - r) * hw,
        originY + (c + r) * hh,
      ];

      const leftCorner = iso(GRID_SIZE, 0);
      const bottomCorner = iso(GRID_SIZE, GRID_SIZE);
      const rightCorner = iso(0, GRID_SIZE);

      // Soft diffused shadow beneath the minimalist base platform
      ctx.save();
      ctx.fillStyle = "rgba(20, 19, 17, 0.05)";
      ctx.beginPath();
      ctx.moveTo(leftCorner[0], leftCorner[1] + slabDepth + 8);
      ctx.lineTo(bottomCorner[0], bottomCorner[1] + slabDepth + 12);
      ctx.lineTo(rightCorner[0], rightCorner[1] + slabDepth + 8);
      ctx.lineTo(originX, originY + slabDepth + 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Thin, minimalist stone architectural base (no heavy black block or text)
      ctx.beginPath();
      ctx.moveTo(leftCorner[0], leftCorner[1]);
      ctx.lineTo(bottomCorner[0], bottomCorner[1]);
      ctx.lineTo(bottomCorner[0], bottomCorner[1] + slabDepth);
      ctx.lineTo(leftCorner[0], leftCorner[1] + slabDepth);
      ctx.closePath();
      ctx.fillStyle = "#e7e5e4";
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(bottomCorner[0], bottomCorner[1]);
      ctx.lineTo(rightCorner[0], rightCorner[1]);
      ctx.lineTo(rightCorner[0], rightCorner[1] + slabDepth);
      ctx.lineTo(bottomCorner[0], bottomCorner[1] + slabDepth);
      ctx.closePath();
      ctx.fillStyle = "#d6d3d1";
      ctx.fill();

      // Fine crisp top edge highlight
      ctx.strokeStyle = "rgba(20, 19, 17, 0.08)";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(leftCorner[0], leftCorner[1]);
      ctx.lineTo(bottomCorner[0], bottomCorner[1]);
      ctx.lineTo(rightCorner[0], rightCorner[1]);
      ctx.stroke();

      const nextHits: HitItem[] = [];
      let labelInfo: {
        text: string;
        x: number;
        y: number;
        accent: boolean;
      } | null = null;

      // Back-to-front painter's order
      for (let sum = 0; sum <= (GRID_SIZE - 1) * 2; sum++) {
        for (let r = 0; r < GRID_SIZE; r++) {
          const c = sum - r;
          if (c < 0 || c >= GRID_SIZE) continue;

          const k = keyOf(r, c);
          const b = grid.get(k);

          const pTop = iso(r, c);
          const pRight = iso(r, c + 1);
          const pBottom = iso(r + 1, c + 1);
          const pLeft = iso(r + 1, c);

          const tilePath = new Path2D();
          tilePath.moveTo(pTop[0], pTop[1]);
          tilePath.lineTo(pRight[0], pRight[1]);
          tilePath.lineTo(pBottom[0], pBottom[1]);
          tilePath.lineTo(pLeft[0], pLeft[1]);
          tilePath.closePath();

          const isTileHovered = !b && hoveredType === "tile" && hoveredKey === k;
          ctx.fillStyle = isTileHovered ? "#fff1e6" : "#fafaf9";
          ctx.strokeStyle = isTileHovered
            ? "rgba(204, 84, 14, 0.45)"
            : "#e7e5e4";
          ctx.lineWidth = isTileHovered ? 1 : 0.85;
          ctx.fill(tilePath);
          ctx.stroke(tilePath);

          if (!b) {
            nextHits.push({ type: "tile", r, c, path: tilePath });
            if (isTileHovered) {
              labelInfo = {
                text: "Click to deploy",
                x: (pTop[0] + pBottom[0]) / 2,
                y: (pTop[1] + pBottom[1]) / 2 - 4,
                accent: false,
              };
            }
            continue;
          }

          const isBHovered = hoveredType === "building" && hoveredKey === k;
          const targetLift = isBHovered ? hw * 0.3 : 0;
          b.lift += (targetLift - b.lift) * 0.2;

          let dropOffset = 0;
          let alpha = 1;
          if (!b.staticPlaced) {
            const raw = clamp01((now - b.startTime) / DROP_MS);
            const eased = easeOutBack(raw);
            dropOffset = (1 - eased) * (hh * 4.5);
            alpha = clamp01(raw * 1.6);
          }

          const inset = (1 - footprint) / 2;
          const r0 = r + inset;
          const c0 = c + inset;
          const r1 = r + 1 - inset;
          const c1 = c + 1 - inset;
          const height = b.floors * floorUnit;
          const liftY = b.lift + dropOffset;
          const pal = PALETTES[b.paletteIndex];

          // Subtle ground contact shadow
          const bTop = iso(r0, c0);
          const bRight = iso(r0, c1);
          const bBottom = iso(r1, c1);
          const bLeft = iso(r1, c0);

          ctx.save();
          const shadowOpacity = isBHovered
            ? 0.2
            : Math.max(0.06, 0.1 * alpha);
          ctx.fillStyle = `rgba(20, 19, 17, ${shadowOpacity})`;
          ctx.beginPath();
          ctx.moveTo(bTop[0] + 1, bTop[1] + 1);
          ctx.lineTo(bRight[0] + 1.5, bRight[1] + 1);
          ctx.lineTo(bBottom[0] + 1, bBottom[1] + 1.5);
          ctx.lineTo(bLeft[0] - 0.5, bLeft[1] + 1);
          ctx.closePath();
          ctx.fill();
          ctx.restore();

          ctx.save();
          ctx.globalAlpha = alpha;

          const colors = isBHovered
            ? {
                top: "#3f3f46",
                left: "#27272a",
                right: "#141311",
                edge: "#cc540e",
              }
            : {
                top: pal.top,
                left: pal.left,
                right: pal.right,
                edge: pal.edge,
              };

          const main = drawBox(
            iso,
            r0,
            c0,
            r1,
            c1,
            liftY,
            height,
            colors,
            isBHovered ? 1 : 0.6,
          );

          // Architectural recessed roof parapet detail
          const rim = inset + 0.09;
          const rt = iso(r + rim, c + rim);
          const rr = iso(r + rim, c + 1 - rim);
          const rb = iso(r + 1 - rim, c + 1 - rim);
          const rl = iso(r + 1 - rim, c + rim);
          ctx.beginPath();
          ctx.moveTo(rt[0], rt[1] - height - liftY);
          ctx.lineTo(rr[0], rr[1] - height - liftY);
          ctx.lineTo(rb[0], rb[1] - height - liftY);
          ctx.lineTo(rl[0], rl[1] - height - liftY);
          ctx.closePath();
          ctx.fillStyle = isBHovered ? "#27272a" : pal.roofInset;
          ctx.fill();

          // Optional minimalist stepped penthouse block on taller towers
          let topAnchorY = main.top[1] - height - liftY;
          if (b.hasPenthouse) {
            const pInset = inset + 0.16;
            const pH = hh * 0.42;
            const pent = drawBox(
              iso,
              r + pInset,
              c + pInset,
              r + 1 - pInset,
              c + 1 - pInset,
              liftY + height,
              pH,
              colors,
              0.55,
            );
            topAnchorY = pent.top[1] - (liftY + height + pH);
          }

          // Refined architectural horizontal window slits per floor
          const floorCount = Math.floor(b.floors);
          const winLeftColor = isBHovered
            ? "rgba(255, 173, 92, 0.85)"
            : pal.winLeft;
          const winRightColor = isBHovered
            ? "rgba(240, 126, 17, 0.6)"
            : pal.winRight;

          for (let f = 1; f <= floorCount; f++) {
            const wy = f * floorUnit - floorUnit * 0.42;
            if (wy >= height - 2) continue;
            const segs = 2;
            for (let s = 0; s < segs; s++) {
              const t0 = 0.18 + s * 0.38;
              const t1 = t0 + 0.24;

              // Left face window band
              ctx.strokeStyle = winLeftColor;
              ctx.lineWidth = Math.max(1.2, hh * 0.14);
              ctx.beginPath();
              ctx.moveTo(
                main.left[0] + (main.bottom[0] - main.left[0]) * t0,
                main.left[1] + (main.bottom[1] - main.left[1]) * t0 - wy - liftY,
              );
              ctx.lineTo(
                main.left[0] + (main.bottom[0] - main.left[0]) * t1,
                main.left[1] + (main.bottom[1] - main.left[1]) * t1 - wy - liftY,
              );
              ctx.stroke();

              // Right face window band
              ctx.strokeStyle = winRightColor;
              ctx.beginPath();
              ctx.moveTo(
                main.bottom[0] + (main.right[0] - main.bottom[0]) * t0,
                main.bottom[1] +
                  (main.right[1] - main.bottom[1]) * t0 -
                  wy -
                  liftY,
              );
              ctx.lineTo(
                main.bottom[0] + (main.right[0] - main.bottom[0]) * t1,
                main.bottom[1] +
                  (main.right[1] - main.bottom[1]) * t1 -
                  wy -
                  liftY,
              );
              ctx.stroke();
            }
          }

          // Combined silhouette hit path
          const hitPath = new Path2D();
          hitPath.addPath(main.leftFace);
          hitPath.addPath(main.rightFace);
          hitPath.addPath(main.topFace);
          nextHits.push({ type: "building", r, c, path: hitPath });

          ctx.restore();
        }
      }

      hitItems = nextHits;

      if (labelInfo) {
        drawLabel(labelInfo.text, labelInfo.x, labelInfo.y, labelInfo.accent);
      }

      rafId = requestAnimationFrame(render);
    };

    const hitTest = (clientX: number, clientY: number): HitItem | null => {
      const rect = canvas.getBoundingClientRect();
      const x = (clientX - rect.left) * dpr;
      const y = (clientY - rect.top) * dpr;
      pointerX = x;
      pointerY = y;

      for (let i = hitItems.length - 1; i >= 0; i--) {
        if (ctx.isPointInPath(hitItems[i].path, pointerX, pointerY)) {
          return hitItems[i];
        }
      }
      return null;
    };

    const onPointerMove = (e: PointerEvent) => {
      const hit = hitTest(e.clientX, e.clientY);
      if (hit) {
        hoveredKey = keyOf(hit.r, hit.c);
        hoveredType = hit.type;
        canvas.style.cursor = "pointer";
      } else {
        hoveredKey = null;
        hoveredType = null;
        canvas.style.cursor = "default";
      }
    };

    const onPointerLeave = () => {
      hoveredKey = null;
      hoveredType = null;
      canvas.style.cursor = "default";
    };

    const onClick = (e: MouseEvent) => {
      const hit = hitTest(e.clientX, e.clientY);
      if (hit && hit.type === "tile") {
        addCustomer(hit.r, hit.c);
      }
    };

    resize();
    seedInitial();
    rafId = requestAnimationFrame(render);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      ro.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-black/[0.08] bg-white text-[#141311] shadow-[0_2px_6px_rgba(0,0,0,0.03),0_12px_28px_rgba(0,0,0,0.055)] sm:flex-row sm:items-center">
      <div className="flex w-full shrink-0 items-center justify-center px-3 pt-2 sm:w-[54%] sm:py-2 sm:pl-4 sm:pr-0">
        <canvas
          key="arch-city-v5"
          ref={canvasRef}
          aria-label="Interactive isometric architectural city showing multi-tenant customer buildings"
          className="block min-h-[200px] w-full max-w-[300px] touch-manipulation"
          style={{ aspectRatio: "100 / 74" }}
        />
      </div>

      <div className="flex-1 px-6 pb-6 pt-1 sm:pl-4 sm:pr-7 sm:py-6">
        <h2 className="text-[1.2rem] font-semibold tracking-[-0.025em] text-[#141311] sm:text-[1.35rem]">
          SaaS Product Builds
        </h2>
        <p className="mt-2 max-w-[28ch] text-[12.5px] leading-relaxed text-[#5e5c57]">
          From schema to launch. Auth, billing, dashboards, and multi-tenant
          scale built to grow.
        </p>
      </div>
    </article>
  );
}
