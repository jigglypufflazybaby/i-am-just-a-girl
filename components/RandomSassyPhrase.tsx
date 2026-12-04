"use client";

import { useEffect, useState } from "react";

const SASSY_LINES = [
  "Cut sugar, losers & excuses",
  "Diva first. Details later.",
  "Too glam for the nonsense.",
  "Sweet face, sharper standards.",
  "Main character, no auditions.",
  "Delulu with excellent taste.",
];

export function RandomSassyPhrase() {
  const [phrase, setPhrase] = useState(SASSY_LINES[0]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPhrase(SASSY_LINES[Math.floor(Math.random() * SASSY_LINES.length)]);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  return <span className="tv-interest-card-tagline">{phrase}</span>;
}