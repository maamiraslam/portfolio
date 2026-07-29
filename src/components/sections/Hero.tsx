"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiArrowDown, FiDownload, FiFolder, FiMail } from "react-icons/fi";
import { profile, floatingTechIcons } from "@/data/resume";
import { MagneticLink } from "@/components/ui/MagneticButton";
import { TechIcon } from "@/components/ui/icons";

const orbitIcons = floatingTechIcons.slice(0, 8);

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(-py * 14);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const transform = useMotionTemplate`rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const typeSequence = profile.roles.flatMap((role) => [role, 1800]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-1.5 text-sm text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-emerald" />
            </span>
            Available for new opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient">{profile.firstName}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-3 h-10 font-display text-xl font-medium text-muted sm:text-2xl md:h-12 md:text-3xl"
          >
            <TypeAnimation
              sequence={typeSequence}
              wrapper="span"
              speed={50}
              deletionSpeed={65}
              repeat={Infinity}
              className="text-foreground"
              cursor
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-pretty text-base text-muted sm:text-lg"
          >
            {profile.tagline} {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticLink
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              <FiDownload size={16} /> View Resume
            </MagneticLink>
            <MagneticLink href="#projects" variant="secondary">
              <FiFolder size={16} /> View Projects
            </MagneticLink>
            <MagneticLink href="#contact" variant="ghost">
              <FiMail size={16} /> Contact Me
            </MagneticLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96"
          style={{ perspective: 1200 }}
        >
          <div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex h-full w-full items-center justify-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent-cyan via-accent-blue to-accent-purple opacity-70 blur-2xl animate-gradient"
            />

            <motion.div
              style={{ transform }}
              className="relative flex h-[85%] w-[85%] items-center justify-center rounded-full border border-border bg-surface-2 glass-strong"
            >
              <div className="flex h-[92%] w-[92%] items-center justify-center overflow-hidden rounded-full border border-border bg-gradient-to-br from-surface to-background text-6xl font-display font-bold text-gradient sm:text-7xl">
                {profile.initials}
              </div>
            </motion.div>

            {orbitIcons.map((icon, index) => {
              const angle = (index / orbitIcons.length) * Math.PI * 2;
              const radius = 46;
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              return (
                <motion.div
                  key={icon}
                  className="absolute flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 text-lg text-accent-cyan glass shadow-md"
                  style={{ left: `${x}%`, top: `${y}%` }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.06, duration: 0.5 }}
                  whileHover={{ scale: 1.2 }}
                >
                  <motion.span
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4 + (index % 3),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: index * 0.2,
                    }}
                  >
                    <TechIcon name={icon} className="h-5 w-5" />
                  </motion.span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        data-cursor="interactive"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-widest text-muted"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll
        <FiArrowDown size={16} />
      </motion.a>
    </section>
  );
}
