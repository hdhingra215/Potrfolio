"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const roles = [
  "Product",
  "Agentic AI",
  "Prompt Engineer",
  "Video Editor",
  "Photographer",
];

export default function RotatingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  if (!roles[index]) return <span>Product</span>;

  return (
    <div className="relative z-10 flex justify-center items-center h-10 w-full">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(8px)", y: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="absolute text-white/60 text-2xl md:text-3xl whitespace-nowrap left-1/2 -translate-x-1/2"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
