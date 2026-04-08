"use client";

import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}

export default function GlassCard({
  children,
  className = "",
  delay = 0,
  id,
}: GlassCardProps) {
  return (
    <motion.div
      id={id}
      className={`bg-card/40 backdrop-blur-xl border border-border rounded-2xl p-6 transition-colors duration-300 hover:border-white/[0.1] ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
