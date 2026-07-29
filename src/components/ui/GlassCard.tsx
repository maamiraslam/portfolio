"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  glowColor = "cyan",
  interactive = true,
}: {
  children: ReactNode;
  className?: string;
  glowColor?: "cyan" | "purple" | "emerald";
  interactive?: boolean;
}) {
  const glow = {
    cyan: "hover:shadow-[0_0_40px_-8px_var(--glow-1)]",
    purple: "hover:shadow-[0_0_40px_-8px_var(--glow-2)]",
    emerald: "hover:shadow-[0_0_40px_-8px_var(--glow-3)]",
  }[glowColor];

  return (
    <motion.div
      whileHover={interactive ? { y: -6 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "glass rounded-2xl border border-border p-6 transition-shadow duration-300",
        interactive && glow,
        className
      )}
    >
      {children}
    </motion.div>
  );
}
