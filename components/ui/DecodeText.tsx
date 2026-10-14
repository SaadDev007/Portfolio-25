"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&";
const LOWER = "abcdefghijklmnopqrstuvwxyz<>/=";
const DIGIT = "0123456789";

function randomGlyph(ch: string) {
  const set = /[A-Z]/.test(ch) ? UPPER : /[a-z]/.test(ch) ? LOWER : /\d/.test(ch) ? DIGIT : UPPER;
  return set[Math.floor(Math.random() * set.length)];
}

type DecodeTextProps = {
  text: string;
  duration?: number; // ms
  className?: string;
};

/**
 * Glyph "decode" effect: random characters resolve left-to-right into the
 * real text when scrolled into view. The real text is in the DOM (sr-only);
 * each scrambled glyph is drawn over an invisible copy of the real character,
 * so widths and line wrapping never change while it animates.
 */
export function DecodeText({ text, duration = 900, className = "" }: DecodeTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  // null = fully resolved (also the server render)
  const [glyphs, setGlyphs] = useState<string[] | null>(null);
  const [resolved, setResolved] = useState(text.length);

  useEffect(() => {
    if (!inView || reduce) {
      setGlyphs(null);
      return;
    }

    let raf = 0;
    let lastStep = -1;
    const start = performance.now();
    const STEP_MS = 45;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const step = Math.floor(elapsed / STEP_MS);

      if (progress === 1) {
        setGlyphs(null);
        setResolved(text.length);
        return;
      }
      if (step !== lastStep) {
        lastStep = step;
        setResolved(Math.floor(progress * text.length));
        setGlyphs(Array.from(text, randomGlyph));
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, text, duration]);

  const words = text.split(" ");
  let offset = 0;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => {
          const start = offset;
          offset += word.length + 1;
          return (
            <span key={w}>
              {w > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((ch, c) => {
                  const idx = start + c;
                  const scrambled = glyphs && idx >= resolved;
                  return scrambled ? (
                    <span key={c} className="relative inline-block">
                      <span className="invisible">{ch}</span>
                      <span className="absolute inset-0 text-center text-primary/80">
                        {glyphs[idx]}
                      </span>
                    </span>
                  ) : (
                    <span key={c}>{ch}</span>
                  );
                })}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
