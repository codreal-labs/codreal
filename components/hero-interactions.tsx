"use client";

import { useRef, useState } from "react";
import type {
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from "react";

type HeroCanvasProps = {
  children: ReactNode;
  className: string;
};

export function HeroCanvas({ children, className }: HeroCanvasProps) {
  const [activeColumn, setActiveColumn] = useState<number | null>(null);

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const column = Math.floor((event.clientX - bounds.left) / 97);
    setActiveColumn((current) => (current === column ? current : column));
  }

  return (
    <div
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setActiveColumn(null)}
    >
      {activeColumn !== null && (
        <div
          key={activeColumn}
          aria-hidden="true"
          className="hero-grid-column"
          style={{ left: `${activeColumn * 97}px` }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, rgba(0, 0, 0, 0.045) 0 1px, transparent 1px 97px)",
        }}
      />
      {children}
    </div>
  );
}
export function DraggableWord({ word }: { word: string }) {
  return (
    <span
      role="group"
      aria-label={`${word}. Go on, grab a letter.`}
      className="inline-flex"
    >
      {Array.from(word).map((letter, index) => (
        <DraggableLetter
          key={`${letter}-${index}`}
          letter={letter}
          index={index}
        />
      ))}
    </span>
  );
}

function DraggableLetter({
  letter,
  index,
}: {
  letter: string;
  index: number;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0, rotation: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const activePointer = useRef<{
    id: number;
    startX: number;
    startY: number;
  } | null>(null);

  function startDrag(event: ReactPointerEvent<HTMLSpanElement>) {
    event.preventDefault();
    activePointer.current = {
      id: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function moveLetter(event: ReactPointerEvent<HTMLSpanElement>) {
    const pointer = activePointer.current;
    if (!pointer || pointer.id !== event.pointerId) return;

    const x = event.clientX - pointer.startX;
    setOffset({
      x,
      y: event.clientY - pointer.startY,
      rotation: Math.max(-12, Math.min(12, x * 0.25)),
    });
  }

  function returnLetter(event: ReactPointerEvent<HTMLSpanElement>) {
    if (activePointer.current?.id !== event.pointerId) return;
    activePointer.current = null;
    setIsDragging(false);
    setOffset({ x: 0, y: 0, rotation: 0 });
  }

  return (
    <span
      className="hero-letter-land inline-block"
      style={{ animationDelay: `${index * 75}ms` }}
    >
      <span
        aria-hidden="true"
        className={`hero-letter-drag inline-block select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{
          touchAction: "none",
          color: isDragging ? "#f07e11" : "#141311",
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${offset.rotation}deg)`,
          transition: isDragging
            ? "none"
            : "transform 560ms cubic-bezier(0.34, 1.56, 0.64, 1), color 180ms ease",
        }}
        onPointerDown={startDrag}
        onPointerMove={moveLetter}
        onPointerUp={returnLetter}
        onPointerCancel={returnLetter}
      >
        {letter}
      </span>
    </span>
  );
}
