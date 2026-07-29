"use client";

import { motion } from "framer-motion";
import { FiTerminal } from "react-icons/fi";
import type { Project } from "@/types";
import { TechIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const accentGradients: Record<Project["accent"], string> = {
  cyan: "from-accent-cyan/25 via-accent-blue/15 to-transparent",
  purple: "from-accent-purple/25 via-accent-blue/15 to-transparent",
  emerald: "from-accent-emerald/25 via-accent-cyan/15 to-transparent",
};

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <div
      className={cn(
        "relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-gradient-to-br",
        accentGradients[project.accent]
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative flex items-center gap-3 text-muted">
        <FiTerminal className="h-5 w-5 text-accent-cyan" />
        <span className="font-mono text-xs">{project.stack[0]} pipeline</span>
      </div>

      <div className="absolute bottom-3 right-3 flex gap-2">
        {project.stack.slice(0, 4).map((tech, index) => (
          <motion.div
            key={tech}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-accent-cyan glass"
          >
            <TechIcon
              name={techIconKey(tech)}
              className="h-4 w-4"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function techIconKey(name: string) {
  const map: Record<string, string> = {
    Jenkins: "jenkins",
    GitHub: "github",
    SonarQube: "sonarqube",
    Docker: "docker",
    Kubernetes: "kubernetes",
    Prometheus: "prometheus",
    Grafana: "grafana",
    Nginx: "nginx",
    IIS: "iis",
    Git: "git",
    Linux: "linux",
    Apache: "server",
    MySQL: "mssql",
    PHP: "code",
  };
  return map[name] ?? "cloud";
}
