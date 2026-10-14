"use client";

import { MotionConfig } from "framer-motion";

// Framer Motion skips transform/layout animations for users who
// prefer reduced motion (opacity fades still run).
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
