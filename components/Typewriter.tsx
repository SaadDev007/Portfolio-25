"use client";

import { useEffect, useState } from "react";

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
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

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
