"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";

export default function SelectableCityWindow() {
  const [isSelected, setIsSelected] = useState(true);

  function toggleSelection() {
    setIsSelected((selected) => !selected);
  }

  function handleKeyDown(event: KeyboardEvent<SVGGElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggleSelection();
  }

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={
        isSelected
          ? "Deselect the lit city window"
          : "Select the city window"
      }
      aria-pressed={isSelected}
      onClick={toggleSelection}
      onKeyDown={handleKeyDown}
      className="footer-selectable-window"
    >
      <rect
        className="footer-window-hit-area"
        x="647"
        y="90"
        width="28"
        height="31"
        fill="transparent"
      />
      {isSelected && (
        <path
          d="M666 100 C 701 66, 728 61, 752 82"
          fill="none"
          stroke="#f07e11"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
      <rect
        x="656"
        y="100"
        width="9"
        height="11"
        rx="0.5"
        fill={isSelected ? "#f07e11" : "#858a82"}
      />
    </g>
  );
}
