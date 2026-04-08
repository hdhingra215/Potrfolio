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
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        {project.description}
      </p>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects
          .filter((p) => p.featured)
          .map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
      </div>
    </section>
  );
}
