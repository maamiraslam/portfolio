"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechIcon } from "@/components/ui/icons";
import { skillCategories } from "@/data/resume";

const allTech = Array.from(
  new Map(
    skillCategories
      .flatMap((category) => category.skills)
      .map((skill) => [skill.name, skill])
  ).values()
);

export function TechStack() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative py-24">
      <Container>
        <SectionHeading
          eyebrow="Technology Wall"
          title="Tools I reach for every day"
          align="center"
        />

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {allTech.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.03, duration: 0.4 }}
              className="relative"
              onMouseEnter={() => setActive(tech.name)}
              onMouseLeave={() => setActive(null)}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4 + (index % 4),
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (index % 5) * 0.3,
                }}
                whileHover={{ scale: 1.15 }}
                data-cursor="interactive"
                className="glass flex h-16 w-16 cursor-pointer items-center justify-center rounded-2xl border border-border text-2xl text-accent-cyan transition-shadow duration-300 hover:shadow-[0_0_30px_-6px_var(--glow-1)] sm:h-20 sm:w-20"
              >
                <TechIcon name={tech.icon} className="h-8 w-8 sm:h-9 sm:w-9" />
              </motion.div>

              <motion.span
                initial={{ opacity: 0, y: 6 }}
                animate={{
                  opacity: active === tech.name ? 1 : 0,
                  y: active === tech.name ? 0 : 6,
                }}
                transition={{ duration: 0.2 }}
                className="glass-strong pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border px-3 py-1 text-xs font-medium"
              >
                {tech.name}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
