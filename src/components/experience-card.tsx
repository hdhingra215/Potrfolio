"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import GlassCard from "./glass-card";
import { experiences } from "@/data/experience";
import { useSoundContext } from "@/context/sound-context";

function AccordionItem({
  title,
  company,
  description,
}: {
  title: string;
  company: string;
  description: string;
}) {
  const [open, setOpen] = useState(false);
  const { playClick } = useSoundContext();

  return (
    <div className="border-b border-border last:border-0">
      <button
        onClick={() => {
          setOpen(!open);
          playClick();
        }}
        className="w-full flex items-center justify-between py-3 text-left group cursor-pointer"
      >
        <div className="flex items-baseline gap-2">
          <h4 className="text-sm font-medium text-foreground">{title}</h4>
          <span className="text-xs text-muted-foreground">&mdash; {company}</span>
        </div>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ExperienceCard() {
  return (
    <GlassCard className="col-span-12 md:col-span-7" delay={0.1} id="experience">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-foreground tracking-wide uppercase">
          Experience
        </h3>
        <span className="text-[11px] text-[#22c55e] font-medium">
          User behavior &amp; growth
        </span>
      </div>
      {experiences.map((exp) => (
        <AccordionItem key={exp.title + exp.company} {...exp} />
      ))}
    </GlassCard>
  );
}
