"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/=+";

type DecodeTextProps = {
  text: string;
  duration?: number; // ms
  className?: string;
};

/**
 * Glyph "decode" effect: random characters resolve left-to-right into the
 * real text when scrolled into view. The real text is always in the DOM
 * (sr-only) and an invisible copy reserves the layout, so nothing shifts.
 */
export function DecodeText({ text, duration = 900, className = "" }: DecodeTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!inView || reduce) {
      setOutput(text);
      return;
    }

    let raf = 0;
    let lastStep = -1;
    const start = performance.now();
    const STEP_MS = 40;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const step = Math.floor(elapsed / STEP_MS);

      if (step !== lastStep || progress === 1) {
        lastStep = step;
        const resolved = Math.floor(progress * text.length);
        let next = "";
        for (let i = 0; i < text.length; i++) {
          const ch = text[i];
          next +=
            i < resolved || ch === " "
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setOutput(next);
      }

      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, text, duration]);

  return (
    <span ref={ref} className={`relative inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {output}
      </span>
    </span>
  );
}
