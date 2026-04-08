"use client";

import GlassCard from "./glass-card";

const tags = ["Next.js", "TypeScript", "Tailwind", "AI Workflows", "Claude", "Cursor"];

export default function AboutCard() {
  return (
    <GlassCard className="col-span-12 md:col-span-7" delay={0.05}>
      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">
        About
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
        Started in SEO and digital marketing — learned how users think, what
        drives engagement, and how data shapes decisions.
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        Now I build web and AI-driven products, exploring agentic workflows,
        LLMs, and practical automation.
      </p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground bg-accent rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}
