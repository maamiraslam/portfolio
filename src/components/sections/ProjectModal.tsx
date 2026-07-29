"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiCalendar,
  FiCheckCircle,
  FiExternalLink,
  FiGithub,
  FiTarget,
  FiX,
} from "react-icons/fi";
import type { Project } from "@/types";
import { ProjectPreview } from "@/components/sections/ProjectPreview";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="glass-strong relative z-10 max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-border p-6 sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              data-cursor="interactive"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-foreground transition-colors hover:text-accent-cyan"
            >
              <FiX size={18} />
            </button>

            <ProjectPreview project={project} />

            <h3
              id="project-modal-title"
              className="mt-6 font-display text-2xl font-semibold sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <FiCalendar size={14} /> {project.timeline}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-surface-2 px-3 py-1 text-xs text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <section>
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                  Overview
                </h4>
                <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted">
                  {project.description.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-accent-purple">
                  Key Features
                </h4>
                <ul className="flex flex-col gap-2 text-sm text-muted">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <FiCheckCircle
                        size={14}
                        className="mt-0.5 shrink-0 text-accent-emerald"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                  Challenges &amp; Solutions
                </h4>
                <div className="flex flex-col gap-4">
                  {project.challenges.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-border bg-surface-2 p-4 text-sm"
                    >
                      <p className="flex items-start gap-2 text-muted">
                        <FiTarget
                          size={14}
                          className="mt-0.5 shrink-0 text-accent-purple"
                        />
                        {item.challenge}
                      </p>
                      <p className="mt-2 pl-6 text-foreground/90">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-accent-emerald">
                  Results &amp; Achievements
                </h4>
                <ul className="flex flex-col gap-2 text-sm text-muted">
                  {[...project.achievements, ...project.results].map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                      {line}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section className="mt-8 rounded-xl border border-border bg-surface-2 p-4">
              <h4 className="mb-2 font-display text-sm font-semibold uppercase tracking-wide text-muted">
                Lessons Learned
              </h4>
              <ul className="flex flex-col gap-2 text-sm text-muted">
                {project.lessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </section>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="interactive"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 text-sm font-medium transition-colors hover:text-accent-cyan"
                >
                  <FiGithub size={16} /> View on GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="interactive"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple px-5 py-2.5 text-sm font-semibold text-[#04121a]"
                >
                  <FiExternalLink size={16} /> Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
