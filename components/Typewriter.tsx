"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type TypewriterProps = {
  text: string;
  speed?: number; // ms per character
  cursor?: boolean;
};

export function Typewriter({
  text,
  speed = 100,
  cursor = true,
}: TypewriterProps) {
  const reduce = useReducedMotion();
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (reduce) {
      setDisplayed(text);
      return;
    }

    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, reduce]);

  return (
    <span>
      {displayed}
      {cursor && (
        <span className="inline-block ml-1 w-[1ch] animate-pulse text-primary">
          |
        </span>
      )}
    </span>
  );
}
