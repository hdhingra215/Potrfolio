"use client";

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

function TooltipLink({ href, text }: { href: string; text: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block px-3 py-2 bg-card border border-border rounded-lg shadow-lg text-xs text-muted-foreground hover:text-foreground whitespace-nowrap"
    >
      {text} →
    </a>
  );
}

const tooltips: Record<string, React.ReactNode> = {
  "lightroom.lr": (
    <TooltipLink href="https://www.instagram.com/hdhingraclicks" text="View my photography" />
  ),
};

const linkPreviews: Record<string, string> = {
  "photography.png": "https://www.instagram.com/hdhingraclicks",
  "video-editing.mov": "https://www.youtube.com/@hdhingraclicks",
};

export default function SkillsCard() {
  const { playClick } = useSoundContext();

  return (
    <GlassCard className="col-span-12 md:col-span-5" delay={0.15}>
      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">
        Skills
      </h3>
      <FileTree data={skillsData} onItemClick={playClick} tooltips={tooltips} linkPreviews={linkPreviews} />
    </GlassCard>
  );
}
