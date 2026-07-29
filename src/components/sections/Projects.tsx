"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProjectPreview } from "@/components/sections/ProjectPreview";
import { ProjectModal } from "@/components/sections/ProjectModal";
import { projects } from "@/data/resume";
import type { Project } from "@/types";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="Projects"
          title="Pipelines and platforms I have built"
          description="Real infrastructure work spanning CI/CD, containers, cloud, and migration - not tutorials."
        />

        <StaggerGroup
          stagger={0.1}
          className="grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <GlassCard glowColor={project.accent} className="flex h-full flex-col">
                <ProjectPreview project={project} />

                <h3 className="mt-6 font-display text-xl font-semibold">
                  {project.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        data-cursor="interactive"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:text-accent-cyan"
                      >
                        <FiGithub size={15} />
                      </a>
                    )}
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => setSelected(project)}
                    data-cursor="interactive"
                    whileHover={{ x: 3 }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-cyan"
                  >
                    Detailed View <FiArrowUpRight size={15} />
                  </motion.button>
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
