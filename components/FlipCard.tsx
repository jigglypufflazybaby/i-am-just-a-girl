"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";

type FlipCardProps = {
  children: ReactNode;
  back: ReactNode;
  className?: string;
};

export function FlipCard({ children, back, className = "" }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggle = () => setIsFlipped((flipped) => !flipped);
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle();
    }
  };

  return (
    <div
      className={`id-card-flip ${className}${isFlipped ? " is-flipped" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={isFlipped ? "Show the front of the ID card" : "Flip the ID card to see the back"}
      onClick={toggle}
      onKeyDown={handleKeyDown}
    >
      <div className="id-card-flip-inner">
        <div className="id-card-flip-face id-card-flip-front" aria-hidden={isFlipped}>
          {children}
        </div>
        <div className="id-card-flip-face id-card-flip-back" aria-hidden={!isFlipped}>
          {back}
        </div>
      </div>
    </div>
  );
}
