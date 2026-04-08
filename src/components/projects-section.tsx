"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { useSoundContext } from "@/context/sound-context";
import { ArrowUpRight } from "lucide-react";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { playClick } = useSoundContext();

  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={playClick}
      className="group block bg-card/40 backdrop-blur-xl border border-border rounded-2xl p-7 transition-all duration-300 hover:border-[#f97316]/20 cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -3 }}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-base font-semibold text-foreground group-hover:text-[#f97316] transition-colors duration-200">
          {project.title}
        </h3>
        <ArrowUpRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-[#f97316] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
      <div className="flex items-start justify-between gap-4 mb-5">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground bg-accent rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.a>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-foreground mb-2">Projects</h2>
        <p className="text-sm text-muted-foreground">
          Selected work in product, systems, and AI
        </p>
      </motion.div>

      <div className="grid grid-cols-12 gap-6 items-start">
        <div className="col-span-12 md:col-span-7">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects
              .filter((p) => p.featured)
              .map((project, i) => (
                <ProjectCard key={project.title} project={project} index={i} />
              ))}
          </div>
        </div>

        <div className="hidden md:flex col-span-5 items-center justify-center">
          <div className="text-right space-y-2">
            <p className="text-xl font-medium text-white/80 tracking-wide drop-shadow-[0_0_10px_rgba(34,197,94,0.2)]">
              Building more <span className="text-[#22c55e] text-2xl">↗</span>
            </p>

            <p className="text-sm text-white/40 flex items-center justify-end gap-2">
              Compiling Resources
              <span className="flex gap-1 ml-1">
                <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse" />
                <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse delay-100" />
                <span className="w-1.5 h-1.5 bg-[#22c55e] rounded-full animate-pulse delay-200" />
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
