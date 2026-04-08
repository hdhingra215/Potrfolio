"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileTree } from "@/components/ui/file-tree";
import GlassCard from "./glass-card";
import { useSoundContext } from "@/context/sound-context";

const skillsData = [
  {
    name: "product",
    type: "folder" as const,
    children: [
      { name: "product-thinking.ts", type: "file" as const, extension: "ts" },
      { name: "user-behavior.ts", type: "file" as const, extension: "ts" },
      { name: "market-research.ts", type: "file" as const, extension: "ts" },
    ],
  },
  {
    name: "ai",
    type: "folder" as const,
    children: [
      { name: "gen-ai.ts", type: "file" as const, extension: "ts" },
      { name: "prompt-engineering.ts", type: "file" as const, extension: "ts" },
      { name: "agent-workflows.ts", type: "file" as const, extension: "ts" },
    ],
  },
  {
    name: "tech",
    type: "folder" as const,
    children: [
      { name: "nextjs.tsx", type: "file" as const, extension: "tsx" },
      { name: "typescript.ts", type: "file" as const, extension: "ts" },
      { name: "supabase.ts", type: "file" as const, extension: "ts" },
      { name: "tailwind.css", type: "file" as const, extension: "css" },
    ],
  },
  {
    name: "marketing",
    type: "folder" as const,
    children: [
      { name: "seo-strategy.md", type: "file" as const, extension: "md" },
      { name: "analytics.json", type: "file" as const, extension: "json" },
      { name: "content.md", type: "file" as const, extension: "md" },
    ],
  },
  {
    name: "creative",
    type: "folder" as const,
    children: [
      { name: "photography.png", type: "file" as const, extension: "png" },
      { name: "video-editing.mov", type: "file" as const, extension: "mov" },
      { name: "lightroom.lr", type: "file" as const, extension: "lr" },
    ],
  },
];

const creativeLinks: Record<string, { text: string; href: string }> = {
  "photography.png": {
    text: "View my photography",
    href: "https://www.instagram.com/hdhingraclicks",
  },
  "lightroom.lr": {
    text: "View my photography",
    href: "https://www.instagram.com/hdhingraclicks",
  },
  "video-editing.mov": {
    text: "Watch my videos",
    href: "https://www.youtube.com/@hdhingraclicks",
  },
};

function CreativeTooltip({ fileName }: { fileName: string }) {
  const { playClick } = useSoundContext();
  const link = creativeLinks[fileName];
  if (!link) return null;

  return (
    <motion.a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={playClick}
      initial={{ opacity: 0, y: 4, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.96 }}
      transition={{ duration: 0.15 }}
      className="absolute z-20 left-full ml-3 top-0 px-3 py-2 bg-card border border-border rounded-lg shadow-lg text-xs text-muted-foreground hover:text-foreground whitespace-nowrap"
    >
      {link.text} →
    </motion.a>
  );
}

function SkillsTreeWrapper() {
  const [hoveredFile, setHoveredFile] = useState<string | null>(null);
  const { playClick } = useSoundContext();

  return (
    <div
      className="relative"
      onMouseOver={(e) => {
        const target = e.target as HTMLElement;
        const text = target.closest("[class*='font-mono']")?.textContent || null;
        if (text && creativeLinks[text]) {
          setHoveredFile(text);
        }
      }}
      onMouseOut={(e) => {
        const related = e.relatedTarget as HTMLElement | null;
        if (!related?.closest("[class*='font-mono']")) {
          setHoveredFile(null);
        }
      }}
    >
      <FileTree data={skillsData} onItemClick={playClick} />
      <AnimatePresence>
        {hoveredFile && (
          <div
            key={hoveredFile}
            className="pointer-events-auto absolute right-4 top-1/2 -translate-y-1/2"
          >
            <CreativeTooltip fileName={hoveredFile} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function SkillsCard() {
  return (
    <GlassCard className="col-span-12 md:col-span-5" delay={0.15}>
      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">
        Skills
      </h3>
      <SkillsTreeWrapper />
    </GlassCard>
  );
}
