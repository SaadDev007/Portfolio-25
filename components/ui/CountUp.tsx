"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

/**
 * Counts up the numeric part of a stat value ("3+" -> 0..3 + "+").
 * Non-numeric values render unchanged. Server render shows the final value.
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const match = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const target = match ? parseFloat(match[2]) : 0;
  const decimals = match?.[2].includes(".") ? match[2].split(".")[1].length : 0;
  const [current, setCurrent] = useState(target);

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setCurrent(v),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target]);

  if (!match) {
    return <span className={className}>{value}</span>;
  }

  const [, prefix, , suffix] = match;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {prefix}
        {current.toFixed(decimals)}
        {suffix && (
          <span className="ml-0.5 align-baseline font-mono text-[0.5em] font-medium text-primary">
            {suffix}
          </span>
        )}
      </span>
    </span>
  );
}
