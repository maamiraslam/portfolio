"use client";

import { useMemo } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMounted } from "@/hooks/useMounted";

type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  duration: number;
  delay: number;
};

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 10 + 12,
    delay: Math.random() * 6,
  }));
}

export function BackgroundFX() {
  const mounted = useMounted();
  const prefersReducedMotion = usePrefersReducedMotion();
  const particles = useMemo(() => generateParticles(36), []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute -left-32 -top-32 h-[32rem] w-[32rem] rounded-full opacity-60 blur-[110px] animate-blob"
        style={{ background: "var(--glow-1)" }}
      />
      <div
        className="absolute right-[-10rem] top-1/4 h-[28rem] w-[28rem] rounded-full opacity-50 blur-[110px] animate-blob"
        style={{ background: "var(--glow-2)", animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-8rem] left-1/3 h-[26rem] w-[26rem] rounded-full opacity-50 blur-[110px] animate-blob"
        style={{ background: "var(--glow-3)", animationDelay: "-11s" }}
      />

      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 20%, black 40%, transparent 100%)",
        }}
      />

      {mounted && !prefersReducedMotion && (
        <div className="absolute inset-0">
          {particles.map((particle) => (
            <span
              key={particle.id}
              className="absolute rounded-full bg-accent-cyan/40 animate-float-slow"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: particle.size,
                height: particle.size,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="grain-overlay" />
    </div>
  );
}
