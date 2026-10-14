"use client";

import dynamic from "next/dynamic";

// Three.js only loads in the browser, after the hero text has rendered.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

// The hero background is split in two so the binary particles can sit
// between them: grid -> 3D scene -> particles -> fades -> content.

/** Back layer: faint phosphor grid + isometric 3D scene. */
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Faint phosphor grid (40px) */}
      <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(6,249,6,1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,249,6,1)_1px,transparent_1px)] [background-size:40px_40px]" />

      {/* 3D isometric facility */}
      <HeroScene className="absolute inset-0 opacity-40 mix-blend-screen lg:opacity-75" />
    </div>
  );
}

/** Front layer: readability fades + HUD tag, above the particles. */
export function HeroOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Readability fades: keep the hero copy legible over the scene */}
      <div className="absolute inset-y-0 left-0 hidden w-3/5 bg-gradient-to-r from-background-dark/80 via-background-dark/30 to-transparent lg:block" />
      <div className="absolute inset-0 bg-gradient-to-b from-background-dark/50 via-background-dark/20 to-background-dark/80 lg:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background-dark to-transparent" />

      {/* HUD tag (top-right, like the Stitch design) */}
      <div className="absolute right-4 top-4 hidden items-center gap-2 rounded-tag border border-primary/30 bg-black/70 px-3 py-1 font-mono text-[10px] tracking-[0.08em] text-primary backdrop-blur-md sm:flex">
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        {"// SYS: ISOMETRIC_SIMULATION // STATUS: ONLINE"}
      </div>
    </div>
  );
}
