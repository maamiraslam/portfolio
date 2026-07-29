"use client";

import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { experiences } from "@/data/resume";

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Professional journey"
          description="From regional IT support to cloud infrastructure and DevOps engineering."
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-cyan via-accent-purple to-transparent sm:left-[19px]"
          />

          <div className="flex flex-col gap-12">
            {experiences.map((experience, index) => (
              <Reveal key={experience.company} delay={index * 0.1}>
                <div className="relative pl-10 sm:pl-14">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-accent-cyan bg-surface text-accent-cyan sm:h-10 sm:w-10"
                  >
                    <FiBriefcase size={15} />
                  </motion.span>

                  <div className="glass rounded-2xl border border-border p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold sm:text-xl">
                        {experience.role}
                      </h3>
                      {experience.current && (
                        <span className="rounded-full border border-accent-emerald/40 bg-accent-emerald/10 px-3 py-1 text-xs font-medium text-accent-emerald">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent-cyan">
                      {experience.company}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted">
                      <span>{experience.duration}</span>
                      <span className="flex items-center gap-1">
                        <FiMapPin size={12} /> {experience.location}
                      </span>
                    </div>

                    <ul className="mt-4 flex flex-col gap-2 text-sm text-muted">
                      {experience.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {experience.achievements.length > 0 && (
                      <div className="mt-4 rounded-xl border border-border bg-surface-2 p-4">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent-purple">
                          Achievements
                        </p>
                        <ul className="flex flex-col gap-1.5 text-sm text-muted">
                          {experience.achievements.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
