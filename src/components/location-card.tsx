"use client";

import GlassCard from "./glass-card";

export default function LocationCard() {
  return (
    <GlassCard className="col-span-6 md:col-span-5" delay={0.1}>
      <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">
        Location
      </h3>
      <p className="text-2xl font-bold text-foreground">Jodhpur, India</p>
      <div className="flex items-center gap-2 mt-3">
        <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full" />
        <span className="text-xs text-muted-foreground">
          Remote &middot; Open to work
        </span>
      </div>
    </GlassCard>
  );
}
