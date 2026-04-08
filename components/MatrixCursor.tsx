"use client";

import { useEffect, useRef } from "react";

export function MatrixCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Only enable on real mouse devices
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    // ring will lag behind slightly
    let ringX = mouseX;
    let ringY = mouseY;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onDown = () => {
      // subtle “press” feedback
      ringRef.current?.classList.add("scale-75");
      dotRef.current?.classList.add("scale-125");
    };

    const onUp = () => {
      ringRef.current?.classList.remove("scale-75");
      dotRef.current?.classList.remove("scale-125");
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });

    let raf = 0;
    const animate = () => {
      // dot sticks to cursor
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }

      // ring follows smoothly (lerp)
      ringX += (mouseX - ringX) * 0.20;
      ringY += (mouseY - ringY) * 0.20;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 17}px, ${ringY - 17}px, 0)`;
      }

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  // Tailwind scale utilities used via classList in code above
  return (
    <>
      <div ref={ringRef} className="matrix-cursor-ring transition-transform duration-150 ease-out" />
      <div ref={dotRef} className="matrix-cursor-dot transition-transform duration-150 ease-out" />
    </>
  );
}
