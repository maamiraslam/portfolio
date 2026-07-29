"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/icons";
import { skillCategories, floatingTechIcons } from "@/data/resume";

const accents: Array<"cyan" | "purple" | "emerald"> = [
  "cyan",
  "purple",
  "emerald",
];

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 flex justify-center overflow-hidden opacity-30"
      >
        <div className="flex w-max animate-marquee gap-10 text-5xl text-muted">
          {[...floatingTechIcons, ...floatingTechIcons].map((icon, index) => (
            <TechIcon key={`${icon}-${index}`} name={icon} className="h-10 w-10" />
          ))}
        </div>
      </div>

      <Container className="relative">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built for reliability at scale"
          description="Grouped by where each tool fits in the path from code to a running, observable system."
        />

        <StaggerGroup
          stagger={0.08}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
        >
          {skillCategories.map((category, index) => (
            <StaggerItem key={category.title}>
              <GlassCard
                glowColor={accents[index % accents.length]}
                className="h-full"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent-cyan">
                    <TechIcon name={category.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold">
                      {category.title}
                    </h3>
                    <p className="text-xs text-muted">{category.description}</p>
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 font-medium">
                          <TechIcon
                            name={skill.icon}
                            className="h-4 w-4 text-accent-cyan"
                          />
                          {skill.name}
                        </span>
                        <span className="text-xs text-muted">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.2} className="mt-4">
          <p className="text-center text-xs text-muted">
            Proficiency bars reflect hands-on, day-to-day usage rather than a formal
            benchmark.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
