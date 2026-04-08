"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useMotionTemplate, useSpring } from "framer-motion";

export default function GridPattern() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 300, damping: 25, mass: 0.5 });
  const smoothY = useSpring(rawY, { stiffness: 300, damping: 25, mass: 0.5 });

  const maskImage = useMotionTemplate`radial-gradient(350px circle at ${smoothX}px ${smoothY}px, black, transparent)`;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      rawX.set(e.clientX - rect.left);
      rawY.set(e.clientY - rect.top);
    };

    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [rawX, rawY]);

  const gridLines = `
    linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)
  `;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full z-0 pointer-events-auto"
    >
      {/* Static base grid — always visible */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: gridLines,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Cursor-reveal bright grid */}
      <motion.div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: gridLines,
          backgroundSize: "60px 60px",
          maskImage,
          WebkitMaskImage: maskImage,
        }}
      />
    </div>
  );
}
