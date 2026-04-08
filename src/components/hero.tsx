"use client";

import { motion } from "framer-motion";
import { useSoundContext } from "@/context/sound-context";
import RotatingText from "./rotating-text";
import GridPattern from "./grid-pattern";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: "easeOut" as const },
});

export default function Hero() {
  const { playClick } = useSoundContext();

  return (
    <section
      id="home"
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center"
    >
      {/* Grid — sits directly in hero root, no constraints */}
      <GridPattern />

      {/* Gradient glows */}
      <div className="pointer-events-none absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[#22c55e]/[0.06] rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute top-[20%] left-1/3 w-[350px] h-[350px] bg-[#f97316]/[0.04] rounded-full blur-[120px]" />

      {/* Content — above grid */}
      <div className="relative z-10 text-center space-y-6 pointer-events-none px-6">
        <motion.div
          className="flex items-center justify-center gap-2 mb-2"
          {...fade(0.1)}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e]" />
          <span className="text-sm md:text-base text-[#22c55e]">
            Available for internships
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05]"
          {...fade(0.2)}
        >
          Hi, I&apos;m Himanshu Dhingra
        </motion.h1>

        <motion.div
          className="relative z-10 flex justify-center items-center h-10"
          {...fade(0.35)}
        >
          <RotatingText />
        </motion.div>

        <motion.div
          className="flex gap-4 justify-center pt-4 pointer-events-auto"
          {...fade(0.5)}
        >
          <a
            href="#projects"
            onClick={playClick}
            className="w-[160px] flex justify-center items-center px-6 py-3 text-sm font-medium rounded-lg bg-[#22c55e] text-black transition-all duration-200 hover:scale-[1.05]"
          >
            View Projects
          </a>
          <a
            href="#contact"
            onClick={playClick}
            className="w-[160px] flex justify-center items-center px-6 py-3 text-sm font-medium rounded-lg border border-white/20 text-foreground transition-all duration-200 hover:bg-white/10"
          >
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
}
