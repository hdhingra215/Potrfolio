"use client";

import GlassCard from "./glass-card";

export default function QuoteCard() {
  return (
    <GlassCard className="col-span-12 md:col-span-7 flex items-center" delay={0.2}>
      <p className="text-base md:text-lg text-muted-foreground italic leading-relaxed">
        &ldquo;I&apos;m more interested in{" "}
        <span className="text-foreground font-medium not-italic">how</span>{" "}
        a product works than just building it.&rdquo;
      </p>
    </GlassCard>
  );
}
