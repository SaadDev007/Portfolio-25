"use client";

import { motion } from "framer-motion";

const particles = [
  { top: "20%", left: "10%", char: "0", size: "0.8rem" },
  { top: "50%", left: "5%", char: "1" },
  { top: "70%", left: "15%", char: "0", size: "1.2rem" },
  { top: "10%", left: "25%", char: "1" },
  { top: "80%", left: "30%", char: "0", size: "0.9rem" },
  { top: "30%", left: "40%", char: "1" },
  { top: "60%", left: "50%", char: "0" },
  { top: "5%", left: "60%", char: "1", size: "1.1rem" },
  { top: "90%", left: "70%", char: "0" },
  { top: "40%", left: "80%", char: "1" },
  { top: "25%", left: "90%", char: "0", size: "0.7rem" },
  { top: "75%", left: "85%", char: "1" },
  { top: "15%", left: "55%", char: "0" },
  { top: "65%", left: "20%", char: "1" },
  { top: "45%", left: "95%", char: "0" },
];

export function BackgroundParticles() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {particles.map((p, index) => (
        <motion.span
          key={index}
          className="binary-particle"
          style={{
            top: p.top,
            left: p.left,
            fontSize: p.size || "1rem",
          }}
          initial={{
            y: "10vh",
            opacity: 0,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.5, 0.5, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
            delay: index * -1.8, // staggered start, smooth
            times: [0, 0.1, 0.9, 1],
          }}
        >
          {p.char}
        </motion.span>
      ))}
    </div>
  );
}
