"use client";

import { motion } from "framer-motion";
import { useSoundContext } from "@/context/sound-context";

export default function ContactSection() {
  const { playClick } = useSoundContext();

  return (
    <section id="contact" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold text-foreground mb-3">
          Let&apos;s connect
        </h2>
        <p className="text-sm text-muted-foreground mb-8 max-w-sm mx-auto">
          Open to discussing product ideas, AI projects, or collaboration.
        </p>
        <a
          href="mailto:hdhingraclicks@gmail.com"
          onClick={playClick}
          className="inline-flex items-center px-6 py-3 text-sm font-medium rounded-lg border border-white/20 text-foreground transition-all duration-200 hover:bg-white/10"
        >
          hdhingraclicks@gmail.com
        </a>
      </motion.div>

      <div className="mt-16 pt-6 border-t border-border text-center">
        <p className="text-[11px] text-muted-foreground/40">
          &copy; 2026 Himanshu Dhingra
        </p>
      </div>
    </section>
  );
}
