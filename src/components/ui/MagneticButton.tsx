"use client";

import { motion } from "framer-motion";
import { type ReactNode, type MouseEvent, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-[#04121a] font-semibold shadow-[0_8px_30px_-8px_var(--glow-1)]",
  secondary: "glass border border-border text-foreground",
  ghost: "text-foreground hover:text-accent-cyan",
};

const baseClasses =
  "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm transition-colors duration-300";

function useMagnetic() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.25, y: y * 0.25 });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  return { ref, pos, handleMouseMove, handleMouseLeave };
}

export function MagneticButton({
  children,
  className,
  variant = "primary",
  type = "button",
  onClick,
  disabled,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}) {
  const { ref, pos, handleMouseMove, handleMouseLeave } = useMagnetic();

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className="inline-block"
      data-cursor="interactive"
    >
      <motion.button
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.95 }}
        className={cn(baseClasses, variantStyles[variant], className)}
      >
        {children}
      </motion.button>
    </motion.div>
  );
}

export function MagneticLink({
  children,
  className,
  variant = "secondary",
  href,
  target,
  rel,
}: {
  children: ReactNode;
  className?: string;
  variant?: Variant;
  href: string;
  target?: string;
  rel?: string;
}) {
  const { ref, pos, handleMouseMove, handleMouseLeave } = useMagnetic();

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className="inline-block"
      data-cursor="interactive"
    >
      <motion.a
        href={href}
        target={target}
        rel={rel}
        whileTap={{ scale: 0.95 }}
        className={cn(baseClasses, variantStyles[variant], className)}
      >
        {children}
      </motion.a>
    </motion.div>
  );
}
